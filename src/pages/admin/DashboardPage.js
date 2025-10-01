import { supabase } from '../../lib/supabase.js';
import { formatCurrency, formatDate } from '../../utils/helpers.js';

export async function AdminDashboardPage() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    window.navigateTo('/admin/login');
    return '';
  }

  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  const { data: requests } = await supabase
    .from('product_requests')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5);

  const { data: reports } = await supabase
    .from('delivery_reports')
    .select('*, orders(order_number, product_name)')
    .eq('status', 'reported')
    .order('created_at', { ascending: false});

  const { count: totalOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true });

  const { count: pendingOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'received');

  const { count: totalProducts } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })
    .eq('is_published', true);

  const { count: newRequests } = await supabase
    .from('product_requests')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new');

  return `
    <div class="admin-dashboard">
      <div class="admin-header">
        <div class="container">
          <div class="admin-header-content">
            <h1>Admin Dashboard</h1>
            <div class="admin-actions">
              <button onclick="window.navigateTo('/')" class="btn btn-outline">
                View Site
              </button>
              <button onclick="window.adminLogout()" class="btn btn-primary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="container">
        <div class="admin-nav">
          <button onclick="window.navigateTo('/admin/dashboard')" class="nav-item active">
            Dashboard
          </button>
          <button onclick="window.navigateTo('/admin/orders')" class="nav-item">
            Orders
          </button>
          <button onclick="window.navigateTo('/admin/products')" class="nav-item">
            Products
          </button>
          <button onclick="window.navigateTo('/admin/requests')" class="nav-item">
            Requests
          </button>
          <button onclick="window.navigateTo('/admin/reports')" class="nav-item">
            Reports
          </button>
        </div>

        <div class="stats-grid">
          <div class="stat-card card">
            <h3>Total Orders</h3>
            <p class="stat-value">${totalOrders || 0}</p>
          </div>

          <div class="stat-card card">
            <h3>Pending Orders</h3>
            <p class="stat-value">${pendingOrders || 0}</p>
          </div>

          <div class="stat-card card">
            <h3>Published Products</h3>
            <p class="stat-value">${totalProducts || 0}</p>
          </div>

          <div class="stat-card card">
            <h3>New Requests</h3>
            <p class="stat-value">${newRequests || 0}</p>
          </div>
        </div>

        ${reports && reports.length > 0 ? `
          <div class="card mt-4">
            <h2>⚠️ Delivery Reports (${reports.length})</h2>
            <div class="reports-list">
              ${reports.map(report => `
                <div class="report-item alert alert-warning">
                  <p><strong>Order:</strong> ${report.orders?.order_number} - ${report.orders?.product_name}</p>
                  <p><strong>Issue:</strong> ${report.issue_type}</p>
                  <p><strong>Phone:</strong> ${report.customer_phone}</p>
                  <p>${report.description}</p>
                  <button onclick="window.navigateTo('/admin/reports?id=${report.id}')" class="btn btn-sm btn-primary">
                    View Details
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="dashboard-section">
          <h2>Recent Orders</h2>
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${orders?.map(order => `
                  <tr>
                    <td>${order.order_number}</td>
                    <td>
                      ${order.customer_name}<br>
                      <span class="text-small text-muted">${order.customer_phone}</span>
                    </td>
                    <td>${order.product_name} (x${order.quantity})</td>
                    <td>${formatCurrency(order.total_ugx)}</td>
                    <td>
                      <span class="badge ${getStatusBadgeClass(order.status)}">
                        ${formatStatus(order.status)}
                      </span>
                    </td>
                    <td class="text-small">${formatDate(order.created_at)}</td>
                    <td>
                      <button onclick="window.viewOrder('${order.id}')" class="btn btn-sm btn-primary">
                        View
                      </button>
                    </td>
                  </tr>
                `).join('') || '<tr><td colspan="7">No orders yet</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="dashboard-section">
          <h2>Recent Product Requests</h2>
          <div class="requests-grid">
            ${requests?.map(req => `
              <div class="request-card card">
                <h3>${req.title}</h3>
                <p class="text-small text-muted">${req.customer_name} - ${req.customer_phone}</p>
                <p>${req.description.substring(0, 100)}...</p>
                ${req.preferred_price_ugx ? `<p><strong>Budget:</strong> ${formatCurrency(req.preferred_price_ugx)}</p>` : ''}
                <span class="badge ${getRequestStatusClass(req.status)}">${formatStatus(req.status)}</span>
                <button onclick="window.navigateTo('/admin/requests?id=${req.id}')" class="btn btn-sm btn-primary mt-2">
                  View Details
                </button>
              </div>
            `).join('') || '<p>No requests yet</p>'}
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initAdminDashboardPage() {
  window.adminLogout = async () => {
    if (confirm('Are you sure you want to logout?')) {
      await supabase.auth.signOut();
      window.navigateTo('/admin/login');
    }
  };

  window.viewOrder = (orderId) => {
    window.navigateTo(`/admin/orders?id=${orderId}`);
  };
}

function getStatusBadgeClass(status) {
  const classes = {
    received: 'badge-secondary',
    confirmed: 'badge-success',
    out_for_delivery: 'badge-warning',
    delivered: 'badge-success',
    cancelled: 'badge-error',
    closed: 'badge-secondary'
  };
  return classes[status] || 'badge-secondary';
}

function getRequestStatusClass(status) {
  const classes = {
    new: 'badge-warning',
    reviewing: 'badge-secondary',
    quoted: 'badge-success',
    fulfilled: 'badge-success',
    closed: 'badge-secondary'
  };
  return classes[status] || 'badge-secondary';
}

function formatStatus(status) {
  return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
