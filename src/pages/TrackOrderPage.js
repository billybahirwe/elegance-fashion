import { supabase } from '../lib/supabase.js';
import { formatCurrency, formatDate, getWhatsAppLink } from '../utils/helpers.js';

const BUSINESS_PHONE = '+256758629143';

export async function TrackOrderPage(searchParams) {
  const orderNumber = searchParams.get('order') || '';

  return `
    <div class="track-order-page">
      <div class="container">
        <div class="page-header text-center">
          <h1>Track Your Order</h1>
          <p>Enter your order number to check the status</p>
        </div>

        <div class="track-form-container">
          <form id="trackForm" onsubmit="window.trackOrder(event)" class="card">
            <div class="form-group">
              <label class="form-label">Order Number</label>
              <input
                type="text"
                id="orderNumberInput"
                name="order_number"
                placeholder="ORD-20231225-1234"
                value="${orderNumber}"
                required
              >
            </div>

            <button type="submit" class="btn btn-primary btn-lg btn-block">
              Track Order
            </button>
          </form>
        </div>

        <div id="orderResult" class="order-result"></div>
      </div>
    </div>
  `;
}

export function initTrackOrderPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const orderNumber = urlParams.get('order');

  if (orderNumber) {
    setTimeout(() => {
      const form = document.getElementById('trackForm');
      form.dispatchEvent(new Event('submit', { cancelable: true }));
    }, 100);
  }

  window.trackOrder = async (event) => {
    event.preventDefault();

    const orderNumber = document.getElementById('orderNumberInput').value.trim();
    const resultContainer = document.getElementById('orderResult');

    resultContainer.innerHTML = '<div class="loader"></div>';

    try {
      const { data: order, error } = await supabase
        .from('orders')
        .select('*')
        .eq('order_number', orderNumber)
        .maybeSingle();

      if (error) throw error;

      if (!order) {
        resultContainer.innerHTML = `
          <div class="card">
            <div class="alert alert-error">
              Order not found. Please check your order number and try again.
            </div>
          </div>
        `;
        return;
      }

      const statusSteps = [
        { key: 'received', label: 'Order Received', icon: '📝' },
        { key: 'confirmed', label: 'Confirmed', icon: '✅' },
        { key: 'out_for_delivery', label: 'Out for Delivery', icon: '🚚' },
        { key: 'delivered', label: 'Delivered', icon: '📦' }
      ];

      const currentStepIndex = statusSteps.findIndex(s => s.key === order.status);

      const whatsappMessage = `Hi! I'm checking on my order ${order.order_number}`;
      const whatsappLink = getWhatsAppLink(BUSINESS_PHONE, whatsappMessage);

      resultContainer.innerHTML = `
        <div class="card order-details">
          <div class="order-header">
            <h2>Order #${order.order_number}</h2>
            <span class="badge ${getStatusBadgeClass(order.status)}">
              ${formatStatus(order.status)}
            </span>
          </div>

          <div class="order-timeline">
            ${statusSteps.map((step, index) => `
              <div class="timeline-step ${index <= currentStepIndex ? 'completed' : ''}">
                <div class="timeline-icon">${step.icon}</div>
                <div class="timeline-content">
                  <h4>${step.label}</h4>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="order-info-grid">
            <div class="info-section">
              <h3>Product Details</h3>
              <p><strong>Product:</strong> ${order.product_name}</p>
              <p><strong>SKU:</strong> ${order.product_sku}</p>
              <p><strong>Quantity:</strong> ${order.quantity}</p>
            </div>

            <div class="info-section">
              <h3>Delivery Information</h3>
              <p><strong>Type:</strong> ${order.delivery_type === 'delivery' ? 'Delivery' : 'Pickup'}</p>
              ${order.delivery_address ? `<p><strong>Address:</strong> ${order.delivery_address}</p>` : ''}
              ${order.distance_km ? `<p><strong>Distance:</strong> ${order.distance_km.toFixed(1)} km</p>` : ''}
            </div>

            <div class="info-section">
              <h3>Payment Information</h3>
              <p><strong>Status:</strong>
                <span class="badge ${order.payment_status === 'confirmed' ? 'badge-success' : 'badge-warning'}">
                  ${order.payment_status === 'confirmed' ? 'Paid' : 'Pending'}
                </span>
              </p>
              <p><strong>Subtotal:</strong> ${formatCurrency(order.subtotal_ugx)}</p>
              <p><strong>Delivery Fee:</strong> ${formatCurrency(order.delivery_fee_ugx)}</p>
              <p><strong>Total:</strong> ${formatCurrency(order.total_ugx)}</p>
            </div>

            <div class="info-section">
              <h3>Order Date</h3>
              <p>${formatDate(order.created_at)}</p>
            </div>
          </div>

          ${order.payment_status === 'pending' ? `
            <div class="alert alert-warning">
              <strong>Payment Pending</strong><br>
              Please send ${formatCurrency(order.total_ugx)} to ${BUSINESS_PHONE}<br>
              Reference: ${order.order_number}
            </div>
          ` : ''}

          ${order.admin_notes ? `
            <div class="alert alert-info">
              <strong>Note from us:</strong><br>
              ${order.admin_notes}
            </div>
          ` : ''}

          <div class="order-actions">
            <a href="${whatsappLink}" target="_blank" class="btn btn-whatsapp btn-block">
              Contact Us on WhatsApp
            </a>
            <button onclick="window.showReportForm('${order.id}')" class="btn btn-outline btn-block">
              Report an Issue
            </button>
          </div>
        </div>
      `;

    } catch (error) {
      console.error('Track order error:', error);
      resultContainer.innerHTML = `
        <div class="card">
          <div class="alert alert-error">
            An error occurred while tracking your order. Please try again.
          </div>
        </div>
      `;
    }
  };

  window.showReportForm = (orderId) => {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h2>Report Delivery Issue</h2>
          <button onclick="this.closest('.modal').remove()" class="modal-close">&times;</button>
        </div>
        <form id="reportForm" onsubmit="window.submitReport(event, '${orderId}')">
          <div class="form-group">
            <label class="form-label">Issue Type *</label>
            <select name="issue_type" required>
              <option value="">Select issue type</option>
              <option value="delay">Delivery Delay</option>
              <option value="wrong_item">Wrong Item</option>
              <option value="damage">Damaged Item</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Your Phone *</label>
            <input type="tel" name="customer_phone" placeholder="+256..." required>
          </div>

          <div class="form-group">
            <label class="form-label">Description *</label>
            <textarea name="description" rows="4" required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Upload Photos (Optional)</label>
            <input type="file" id="reportProof" accept="image/*" multiple>
          </div>

          <button type="submit" class="btn btn-accent btn-lg btn-block">
            Submit Report
          </button>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
  };

  window.submitReport = async (event, orderId) => {
    event.preventDefault();

    try {
      const formData = new FormData(event.target);
      const proofFiles = Array.from(document.getElementById('reportProof').files);

      const proofUrls = [];
      if (proofFiles.length > 0) {
        const { uploadFile } = await import('../utils/helpers.js');
        for (const file of proofFiles) {
          const url = await uploadFile(file, 'reports', 'delivery-issues');
          proofUrls.push(url);
        }
      }

      const reportData = {
        order_id: orderId,
        customer_phone: formData.get('customer_phone'),
        issue_type: formData.get('issue_type'),
        description: formData.get('description'),
        proof_urls: proofUrls
      };

      const { error } = await supabase
        .from('delivery_reports')
        .insert(reportData);

      if (error) throw error;

      const { showNotification } = await import('../utils/helpers.js');
      showNotification('Your report has been submitted. We will contact you soon.', 'success');

      document.querySelector('.modal').remove();

    } catch (error) {
      console.error('Report submission error:', error);
      const { showNotification } = await import('../utils/helpers.js');
      showNotification('Failed to submit report. Please try again.', 'error');
    }
  };

  function getStatusBadgeClass(status) {
    const classes = {
      received: 'badge-secondary',
      confirmed: 'badge-info',
      out_for_delivery: 'badge-warning',
      delivered: 'badge-success',
      cancelled: 'badge-error',
      closed: 'badge-secondary'
    };
    return classes[status] || 'badge-secondary';
  }

  function formatStatus(status) {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }
}
