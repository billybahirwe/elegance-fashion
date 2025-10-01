import { supabase } from '../lib/supabase.js';
import { formatCurrency } from '../utils/helpers.js';

export async function ProductsPage(searchParams) {
  const categoryId = searchParams.get('category');
  const searchQuery = searchParams.get('search') || '';

  let query = supabase
    .from('products')
    .select(`
      *,
      category:categories(name),
      media:product_media(url, media_type, display_order)
    `)
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  if (searchQuery) {
    query = query.or(`name.ilike.%${searchQuery}%,tags.cs.{${searchQuery}}`);
  }

  const { data: products } = await query;

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order');

  return `
    <div class="products-page">
      <div class="container">
        <div class="page-header">
          <h1>Shop All Products</h1>
          <p>Discover our complete collection of elegant jewelry and perfume</p>
        </div>

        <div class="products-filters">
          <div class="filter-group">
            <label>Search:</label>
            <input
              type="text"
              id="searchInput"
              placeholder="Search products..."
              value="${searchQuery}"
              onkeyup="window.handleSearchInput(event)"
            >
          </div>

          <div class="filter-group">
            <label>Category:</label>
            <select id="categoryFilter" onchange="window.handleCategoryFilter(event)">
              <option value="">All Categories</option>
              ${categories?.map(cat => `
                <option value="${cat.id}" ${categoryId === cat.id ? 'selected' : ''}>
                  ${cat.name}
                </option>
              `).join('') || ''}
            </select>
          </div>
        </div>

        <div class="products-grid">
          ${products?.length > 0
            ? products.map(product => renderProductCard(product)).join('')
            : '<div class="empty-state"><p>No products found</p></div>'
          }
        </div>
      </div>
    </div>
  `;
}

export function initProductsPage() {
  window.handleSearchInput = (event) => {
    if (event.key === 'Enter') {
      const search = event.target.value;
      const url = new URL(window.location);
      if (search) {
        url.searchParams.set('search', search);
      } else {
        url.searchParams.delete('search');
      }
      window.navigateTo(url.pathname + url.search);
    }
  };

  window.handleCategoryFilter = (event) => {
    const category = event.target.value;
    const url = new URL(window.location);
    if (category) {
      url.searchParams.set('category', category);
    } else {
      url.searchParams.delete('category');
    }
    window.navigateTo(url.pathname + url.search);
  };
}

function renderProductCard(product) {
  const mainImage = product.media?.find(m => m.media_type === 'image')?.url || '';
  const price = formatCurrency(product.price_ugx);

  return `
    <div class="product-card" onclick="window.navigateTo('/product/${product.id}')">
      <div class="product-image">
        ${mainImage ? `<img src="${mainImage}" alt="${product.name}" loading="lazy">` : '<div class="no-image">No Image</div>'}
        ${product.stock_quantity === 0 ? '<span class="badge badge-error out-of-stock">Out of Stock</span>' : ''}
        ${product.stock_quantity > 0 && product.stock_quantity < 5 ? '<span class="badge badge-warning low-stock">Low Stock</span>' : ''}
      </div>
      <div class="product-info">
        <p class="product-category">${product.category?.name || 'Uncategorized'}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${price}</p>
        <p class="product-description text-small text-muted">${product.short_description}</p>
        <button class="btn btn-primary btn-sm btn-block" ${product.stock_quantity === 0 ? 'disabled' : ''}>
          ${product.stock_quantity === 0 ? 'Out of Stock' : 'View Details'}
        </button>
      </div>
    </div>
  `;
}
