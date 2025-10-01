import { supabase } from '../lib/supabase.js';
import { formatCurrency, getWhatsAppLink, showNotification, uploadFile } from '../utils/helpers.js';
import { searchLocations, geocodeAddress } from '../utils/geocoding.js';
import { calculateDistance } from '../utils/helpers.js';

const BUSINESS_PHONE = '+256758629143';

export async function ProductDetailPage(searchParams, params) {
  const productId = params.id;

  const { data: product } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(name),
      media:product_media(url, media_type, display_order)
    `)
    .eq('id', productId)
    .single();

  if (!product) {
    return '<div class="container"><h1>Product not found</h1></div>';
  }

  await supabase
    .from('products')
    .update({ views_count: product.views_count + 1 })
    .eq('id', productId);

  const images = product.media?.filter(m => m.media_type === 'image').sort((a, b) => a.display_order - b.display_order) || [];
  const videos = product.media?.filter(m => m.media_type === 'video').sort((a, b) => a.display_order - b.display_order) || [];

  const whatsappMessage = `Hi! I'm interested in ${product.name} (${product.sku}). Price: ${formatCurrency(product.price_ugx)}`;
  const whatsappLink = getWhatsAppLink(BUSINESS_PHONE, whatsappMessage);

  return `
    <div class="product-detail-page">
      <div class="container">
        <button onclick="window.history.back()" class="btn btn-outline btn-sm mb-3">
          ← Back
        </button>

        <div class="product-detail-grid">
          <div class="product-gallery">
            <div class="main-image" id="mainImage">
              ${images.length > 0 ? `<img src="${images[0].url}" alt="${product.name}">` : '<div class="no-image">No Image</div>'}
            </div>
            ${images.length > 1 ? `
              <div class="thumbnail-gallery">
                ${images.map((img, idx) => `
                  <img
                    src="${img.url}"
                    alt="${product.name}"
                    class="${idx === 0 ? 'active' : ''}"
                    onclick="window.changeMainImage('${img.url}', this)"
                  >
                `).join('')}
              </div>
            ` : ''}
            ${videos.length > 0 ? `
              <div class="product-videos">
                ${videos.map(video => `
                  <video controls>
                    <source src="${video.url}" type="video/mp4">
                  </video>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="product-details">
            <div class="product-header">
              <p class="product-category">${product.category?.name || 'Uncategorized'}</p>
              <h1 class="product-title">${product.name}</h1>
              <p class="product-sku">SKU: ${product.sku}</p>
            </div>

            <div class="product-price-section">
              <p class="product-price">${formatCurrency(product.price_ugx)}</p>
              ${product.stock_quantity > 0
                ? `<p class="stock-status in-stock">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    ${product.stock_quantity} in stock
                  </p>`
                : '<p class="stock-status out-of-stock">Out of Stock</p>'
              }
            </div>

            <div class="product-description">
              <h3>Description</h3>
              <p>${product.long_description || product.short_description}</p>
            </div>

            ${product.colors && product.colors.length > 0 ? `
              <div class="product-colors">
                <h3>Available Colors</h3>
                <div class="color-options">
                  ${product.colors.map(color => `
                    <span class="color-badge">${color}</span>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${product.tags && product.tags.length > 0 ? `
              <div class="product-tags">
                ${product.tags.map(tag => `<span class="badge badge-secondary">${tag}</span>`).join('')}
              </div>
            ` : ''}

            <div class="product-actions">
              <button
                onclick="window.openOrderForm()"
                class="btn btn-accent btn-lg btn-block"
                ${product.stock_quantity === 0 ? 'disabled' : ''}
              >
                ${product.stock_quantity === 0 ? 'Out of Stock' : 'I Want This / Command'}
              </button>

              <a href="${whatsappLink}" target="_blank" class="btn btn-whatsapp btn-lg btn-block">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="orderModal" class="modal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>Place Your Order</h2>
            <button onclick="window.closeOrderForm()" class="modal-close">&times;</button>
          </div>
          <form id="orderForm" onsubmit="window.submitOrder(event)">
            <input type="hidden" name="product_id" value="${product.id}">
            <input type="hidden" name="product_name" value="${product.name}">
            <input type="hidden" name="product_sku" value="${product.sku}">
            <input type="hidden" name="unit_price" value="${product.price_ugx}">

            <div class="form-group">
              <label class="form-label">Your Name *</label>
              <input type="text" name="customer_name" required>
            </div>

            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" name="customer_phone" placeholder="+256..." required>
              <span class="form-hint">Used for delivery contact</span>
            </div>

            <div class="form-group">
              <label class="form-label">Email (Optional)</label>
              <input type="email" name="customer_email">
            </div>

            <div class="form-group">
              <label class="form-label">Your Photo (Optional)</label>
              <input type="file" id="customerPhoto" accept="image/*" onchange="window.handlePhotoPreview(event)">
              <span class="form-hint">Upload a selfie for delivery verification (recommended for security)</span>
              <div id="photoPreview" class="photo-preview hidden"></div>
            </div>

            <div class="form-group">
              <label class="form-label">Quantity *</label>
              <input type="number" name="quantity" min="1" max="${product.stock_quantity}" value="1" required onchange="window.updateOrderTotal()">
            </div>

            <div class="form-group">
              <label class="form-label">Delivery Option *</label>
              <select name="delivery_type" onchange="window.toggleDeliveryFields(event)" required>
                <option value="delivery">Delivery</option>
                <option value="pickup">Pickup at Salama Road, Kiyumba</option>
              </select>
            </div>

            <div id="deliveryFields">
              <div class="form-group">
                <label class="form-label">Delivery Location *</label>
                <input
                  type="text"
                  id="deliveryLocation"
                  name="delivery_address"
                  placeholder="Start typing... (e.g., Kampala, Nakawa)"
                  autocomplete="off"
                  onkeyup="window.searchDeliveryLocation(event)"
                >
                <div id="locationSuggestions" class="location-suggestions"></div>
                <input type="hidden" id="deliveryLat" name="delivery_lat">
                <input type="hidden" id="deliveryLng" name="delivery_lng">
              </div>

              <div id="deliveryFeeSection" class="form-group hidden">
                <label class="form-label">Delivery Fee</label>
                <p id="deliveryFeeDisplay" class="delivery-fee"></p>
                <input type="hidden" id="deliveryFee" name="delivery_fee" value="0">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Special Note (Optional)</label>
              <textarea name="customer_note" rows="3" placeholder="Any special instructions..."></textarea>
            </div>

            <div class="order-summary">
              <div class="summary-row">
                <span>Subtotal:</span>
                <span id="subtotal">${formatCurrency(product.price_ugx)}</span>
              </div>
              <div class="summary-row">
                <span>Delivery:</span>
                <span id="deliveryDisplay">${formatCurrency(0)}</span>
              </div>
              <div class="summary-row total">
                <span>Total:</span>
                <span id="total">${formatCurrency(product.price_ugx)}</span>
              </div>
            </div>

            <button type="submit" class="btn btn-accent btn-lg btn-block" id="submitOrderBtn">
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
}

export function initProductDetailPage() {
  window.changeMainImage = (url, thumbnail) => {
    const mainImage = document.getElementById('mainImage');
    mainImage.innerHTML = `<img src="${url}" alt="Product">`;

    document.querySelectorAll('.thumbnail-gallery img').forEach(img => {
      img.classList.remove('active');
    });
    thumbnail.classList.add('active');
  };

  window.openOrderForm = () => {
    document.getElementById('orderModal').classList.add('active');
  };

  window.closeOrderForm = () => {
    document.getElementById('orderModal').classList.remove('active');
  };

  window.handlePhotoPreview = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const preview = document.getElementById('photoPreview');
        preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        preview.classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    }
  };

  window.toggleDeliveryFields = (event) => {
    const deliveryFields = document.getElementById('deliveryFields');
    const deliveryLocation = document.getElementById('deliveryLocation');

    if (event.target.value === 'delivery') {
      deliveryFields.style.display = 'block';
      deliveryLocation.required = true;
    } else {
      deliveryFields.style.display = 'none';
      deliveryLocation.required = false;
      document.getElementById('deliveryFee').value = '0';
      window.updateOrderTotal();
    }
  };

  window.searchDeliveryLocation = async (event) => {
    const query = event.target.value;
    const suggestions = searchLocations(query);

    const container = document.getElementById('locationSuggestions');

    if (suggestions.length > 0) {
      container.innerHTML = suggestions.map(loc => `
        <div class="location-item" onclick='window.selectLocation(${JSON.stringify(loc)})'>
          ${loc.display}
        </div>
      `).join('');
      container.classList.add('active');
    } else {
      container.classList.remove('active');
    }
  };

  window.selectLocation = async (location) => {
    document.getElementById('deliveryLocation').value = location.display;
    document.getElementById('deliveryLat').value = location.lat;
    document.getElementById('deliveryLng').value = location.lng;
    document.getElementById('locationSuggestions').classList.remove('active');

    await window.calculateDeliveryFee();
  };

  window.calculateDeliveryFee = async () => {
    const lat = parseFloat(document.getElementById('deliveryLat').value);
    const lng = parseFloat(document.getElementById('deliveryLng').value);

    if (!lat || !lng) return;

    const { data: config } = await supabase
      .from('delivery_config')
      .select('*')
      .single();

    if (!config) return;

    const distance = calculateDistance(config.base_lat, config.base_lng, lat, lng);
    const deliveryFee = config.base_fee_ugx + (config.rate_per_km_ugx * distance);

    document.getElementById('deliveryFee').value = Math.round(deliveryFee);
    document.getElementById('deliveryFeeDisplay').textContent = `${formatCurrency(Math.round(deliveryFee))} (${distance.toFixed(1)} km)`;
    document.getElementById('deliveryFeeSection').classList.remove('hidden');

    window.updateOrderTotal();
  };

  window.updateOrderTotal = () => {
    const unitPrice = parseInt(document.querySelector('[name="unit_price"]').value);
    const quantity = parseInt(document.querySelector('[name="quantity"]').value) || 1;
    const deliveryFee = parseInt(document.getElementById('deliveryFee').value) || 0;

    const subtotal = unitPrice * quantity;
    const total = subtotal + deliveryFee;

    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('deliveryDisplay').textContent = formatCurrency(deliveryFee);
    document.getElementById('total').textContent = formatCurrency(total);
  };

  window.submitOrder = async (event) => {
    event.preventDefault();

    const btn = document.getElementById('submitOrderBtn');
    btn.disabled = true;
    btn.textContent = 'Processing...';

    try {
      const formData = new FormData(event.target);
      const photoFile = document.getElementById('customerPhoto').files[0];

      let customerPhotoUrl = null;
      if (photoFile) {
        customerPhotoUrl = await uploadFile(photoFile, 'customers', 'order-photos');
      }

      const orderData = {
        product_id: formData.get('product_id'),
        product_name: formData.get('product_name'),
        product_sku: formData.get('product_sku'),
        customer_name: formData.get('customer_name'),
        customer_phone: formData.get('customer_phone'),
        customer_email: formData.get('customer_email') || null,
        customer_photo_url: customerPhotoUrl,
        quantity: parseInt(formData.get('quantity')),
        unit_price_ugx: parseInt(formData.get('unit_price')),
        subtotal_ugx: parseInt(formData.get('unit_price')) * parseInt(formData.get('quantity')),
        delivery_type: formData.get('delivery_type'),
        delivery_address: formData.get('delivery_address') || null,
        delivery_lat: formData.get('delivery_lat') ? parseFloat(formData.get('delivery_lat')) : null,
        delivery_lng: formData.get('delivery_lng') ? parseFloat(formData.get('delivery_lng')) : null,
        delivery_fee_ugx: parseInt(formData.get('delivery_fee') || 0),
        total_ugx: parseInt(formData.get('unit_price')) * parseInt(formData.get('quantity')) + parseInt(formData.get('delivery_fee') || 0),
        customer_note: formData.get('customer_note') || null,
        order_number: await generateOrderNumber()
      };

      if (orderData.delivery_lat && orderData.delivery_lng) {
        const { data: config } = await supabase.from('delivery_config').select('*').single();
        if (config) {
          orderData.distance_km = calculateDistance(
            config.base_lat,
            config.base_lng,
            orderData.delivery_lat,
            orderData.delivery_lng
          );
        }
      }

      let customerId = null;
      const { data: existingCustomer } = await supabase
        .from('customers')
        .select('id')
        .eq('phone', orderData.customer_phone)
        .maybeSingle();

      if (existingCustomer) {
        customerId = existingCustomer.id;
        await supabase
          .from('customers')
          .update({
            name: orderData.customer_name,
            email: orderData.customer_email,
            photo_url: customerPhotoUrl || undefined,
            total_orders: supabase.raw('total_orders + 1')
          })
          .eq('id', customerId);
      } else {
        const { data: newCustomer } = await supabase
          .from('customers')
          .insert({
            name: orderData.customer_name,
            phone: orderData.customer_phone,
            email: orderData.customer_email,
            photo_url: customerPhotoUrl,
            total_orders: 1
          })
          .select()
          .single();

        customerId = newCustomer.id;
      }

      orderData.customer_id = customerId;

      const { data: order, error } = await supabase
        .from('orders')
        .insert(orderData)
        .select()
        .single();

      if (error) throw error;

      window.closeOrderForm();

      const whatsappMessage = `Order Confirmation\n\nOrder #: ${order.order_number}\nProduct: ${order.product_name}\nQuantity: ${order.quantity}\nTotal: ${formatCurrency(order.total_ugx)}\n\nPayment Instructions:\nSend ${formatCurrency(order.total_ugx)} to ${BUSINESS_PHONE}\nReference: ${order.order_number}`;

      const paymentInstructions = `
        <div class="order-success">
          <h2>Order Placed Successfully!</h2>
          <p>Order Number: <strong>${order.order_number}</strong></p>

          <div class="payment-instructions">
            <h3>Payment Instructions</h3>
            <p>Please send payment via Mobile Money:</p>
            <p class="payment-number">${BUSINESS_PHONE}</p>
            <p class="payment-amount">Amount: ${formatCurrency(order.total_ugx)}</p>
            <p class="text-small">Use order number <strong>${order.order_number}</strong> as reference</p>
          </div>

          <a href="${getWhatsAppLink(BUSINESS_PHONE, whatsappMessage)}" target="_blank" class="btn btn-whatsapp btn-lg btn-block">
            Send Order via WhatsApp
          </a>

          <button onclick="window.navigateTo('/track?order=${order.order_number}')" class="btn btn-primary btn-lg btn-block mt-2">
            Track My Order
          </button>
        </div>
      `;

      document.querySelector('.modal-content').innerHTML = paymentInstructions;
      document.getElementById('orderModal').classList.add('active');

    } catch (error) {
      console.error('Order error:', error);
      showNotification('Failed to place order. Please try again.', 'error');
      btn.disabled = false;
      btn.textContent = 'Place Order';
    }
  };

  async function generateOrderNumber() {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `ORD-${date}-${random}`;
  }
}
