import { supabase } from '../lib/supabase.js';
import { navigateTo } from '../lib/router.js';
import { formatCurrency } from '../utils/helpers.js';

export async function HomePage() {
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order');

  const { data: featured } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(name),
      media:product_media(url, media_type, display_order)
    `)
    .eq('is_published', true)
    .eq('is_featured', true)
    .limit(8);

  return `
    <div class="home-page">
      <section class="hero">
        <div class="hero-content">
          <h1>Elegant Fashion & Jewelry</h1>
          <p class="hero-subtitle">Discover timeless pieces that define your style</p>
          <div class="hero-actions">
            <button onclick="window.navigateTo('/products')" class="btn btn-accent btn-lg">
              Shop Now
            </button>
            <button onclick="window.navigateTo('/request')" class="btn btn-outline btn-lg">
              Post Request
            </button>
          </div>
        </div>
      </section>

      <section class="categories-section">
        <div class="container">
          <h2 class="section-title">Shop by Category</h2>
          <div class="categories-grid">
            ${categories?.map(cat => `
              <div class="category-card" onclick="window.navigateTo('/products?category=${cat.id}')">
                ${cat.image_url ? `<img src="${cat.image_url}" alt="${cat.name}">` : ''}
                <div class="category-overlay">
                  <h3>${cat.name}</h3>
                  <p>${cat.description}</p>
                </div>
              </div>
            `).join('') || '<p>No categories yet</p>'}
          </div>
        </div>
      </section>

      <section class="featured-section">
        <div class="container">
          <h2 class="section-title">Featured Products</h2>
          <div class="products-grid">
            ${featured?.map(product => renderProductCard(product)).join('') || '<p>No featured products</p>'}
          </div>
          <div class="text-center mt-4">
            <button onclick="window.navigateTo('/products')" class="btn btn-primary">
              View All Products
            </button>
          </div>
        </div>
      </section>

      <section class="features-section">
        <div class="container">
          <div class="features-grid">
            <div class="feature-card">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 7h-9"></path>
                <path d="M14 17H5"></path>
                <circle cx="17" cy="17" r="3"></circle>
                <circle cx="7" cy="7" r="3"></circle>
              </svg>
              <h3>Fast Delivery</h3>
              <p>Quick delivery across Kampala and Uganda</p>
            </div>

            <div class="feature-card">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <h3>Quality Guarantee</h3>
              <p>Authentic products with quality assurance</p>
            </div>

            <div class="feature-card">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <h3>24/7 Support</h3>
              <p>WhatsApp support anytime you need help</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderProductCard(product) {
  const mainImage = product.media?.find(m => m.media_type === 'image')?.url || '';
  const price = formatCurrency(product.price_ugx);

  return `
    <div class="product-card" onclick="window.navigateTo('/product/${product.id}')">
      <div class="product-image">
        ${mainImage ? `<img src="${mainImage}" alt="${product.name}">` : '<div class="no-image">No Image</div>'}
        ${product.stock_quantity === 0 ? '<span class="badge badge-error out-of-stock">Out of Stock</span>' : ''}
      </div>
      <div class="product-info">
        <p class="product-category">${product.category?.name || 'Uncategorized'}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${price}</p>
        <button class="btn btn-primary btn-sm btn-block" ${product.stock_quantity === 0 ? 'disabled' : ''}>
          ${product.stock_quantity === 0 ? 'Out of Stock' : 'Order Now'}
        </button>
      </div>
    </div>
  `;
}
