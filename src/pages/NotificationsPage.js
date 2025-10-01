import { supabase } from '../lib/supabase.js';
import { formatDate, getSessionData, setSessionData, showNotification } from '../utils/helpers.js';

export async function NotificationsPage() {
  return `
    <div class="notifications-page">
      <div class="container">
        <div class="page-header">
          <h1>Notifications</h1>
          <p>Stay updated on new products and order updates</p>
        </div>

        <div id="notificationContent">
          <div class="notification-setup card">
            <h2>Get Notified About New Products</h2>
            <p>Enter your phone number to receive notifications when we add new products.</p>

            <form id="subscribeForm" onsubmit="window.subscribeToNotifications(event)">
              <div class="form-group">
                <label class="form-label">Your Name</label>
                <input type="text" name="name" required>
              </div>

              <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="tel" name="phone" placeholder="+256..." required>
              </div>

              <div class="form-group">
                <label class="form-label">Email (Optional)</label>
                <input type="email" name="email">
              </div>

              <button type="submit" class="btn btn-accent btn-lg btn-block">
                Subscribe to Notifications
              </button>
            </form>
          </div>

          <div id="notificationList" class="notification-list"></div>
        </div>
      </div>
    </div>
  `;
}

export function initNotificationsPage() {
  const customer = getSessionData('customer');

  if (customer) {
    loadNotifications(customer.id);
  }

  window.subscribeToNotifications = async (event) => {
    event.preventDefault();

    try {
      const formData = new FormData(event.target);

      const { data: existingCustomer } = await supabase
        .from('customers')
        .select('*')
        .eq('phone', formData.get('phone'))
        .maybeSingle();

      if (existingCustomer) {
        await supabase
          .from('customers')
          .update({
            name: formData.get('name'),
            email: formData.get('email') || null,
            notification_enabled: true
          })
          .eq('id', existingCustomer.id);

        setSessionData('customer', existingCustomer);
        showNotification('You are now subscribed to notifications!', 'success');
        loadNotifications(existingCustomer.id);
      } else {
        const { data: newCustomer, error } = await supabase
          .from('customers')
          .insert({
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email') || null,
            notification_enabled: true
          })
          .select()
          .single();

        if (error) throw error;

        setSessionData('customer', newCustomer);
        showNotification('You are now subscribed to notifications!', 'success');
        loadNotifications(newCustomer.id);
      }

    } catch (error) {
      console.error('Subscription error:', error);
      showNotification('Failed to subscribe. Please try again.', 'error');
    }
  };

  window.markAsRead = async (notificationId) => {
    try {
      await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('id', notificationId);

      const customer = getSessionData('customer');
      if (customer) {
        loadNotifications(customer.id);
      }
    } catch (error) {
      console.error('Mark as read error:', error);
    }
  };

  window.viewProduct = (productId, notificationId) => {
    window.markAsRead(notificationId);
    window.navigateTo(`/product/${productId}`);
  };

  window.unsubscribe = async () => {
    const customer = getSessionData('customer');
    if (!customer) return;

    if (!confirm('Are you sure you want to unsubscribe from notifications?')) {
      return;
    }

    try {
      await supabase
        .from('customers')
        .update({ notification_enabled: false })
        .eq('id', customer.id);

      showNotification('You have been unsubscribed from notifications.', 'info');

      setTimeout(() => {
        window.navigateTo('/');
      }, 2000);
    } catch (error) {
      console.error('Unsubscribe error:', error);
      showNotification('Failed to unsubscribe. Please try again.', 'error');
    }
  };
}

async function loadNotifications(customerId) {
  const container = document.getElementById('notificationList');

  try {
    const { data: notifications, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('customer_id', customerId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (notifications && notifications.length > 0) {
      container.innerHTML = `
        <div class="card">
          <div class="notification-header">
            <h2>Your Notifications</h2>
            <button onclick="window.unsubscribe()" class="btn btn-outline btn-sm">
              Unsubscribe
            </button>
          </div>

          <div class="notifications-container">
            ${notifications.map(notif => `
              <div class="notification-item ${notif.is_read ? 'read' : 'unread'}">
                <div class="notification-icon">
                  ${getNotificationIcon(notif.type)}
                </div>
                <div class="notification-content">
                  <h3>${notif.title}</h3>
                  <p>${notif.message}</p>
                  <p class="notification-date text-small text-muted">${formatDate(notif.created_at)}</p>
                </div>
                <div class="notification-actions">
                  ${notif.product_id ? `
                    <button
                      onclick="window.viewProduct('${notif.product_id}', '${notif.id}')"
                      class="btn btn-primary btn-sm"
                    >
                      View Product
                    </button>
                  ` : ''}
                  ${!notif.is_read ? `
                    <button
                      onclick="window.markAsRead('${notif.id}')"
                      class="btn btn-outline btn-sm"
                    >
                      Mark as Read
                    </button>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="card text-center">
          <p>No notifications yet. We'll notify you when we add new products!</p>
          <button onclick="window.unsubscribe()" class="btn btn-outline btn-sm mt-2">
            Unsubscribe
          </button>
        </div>
      `;
    }
  } catch (error) {
    console.error('Load notifications error:', error);
    container.innerHTML = `
      <div class="alert alert-error">
        Failed to load notifications. Please try again later.
      </div>
    `;
  }
}

function getNotificationIcon(type) {
  const icons = {
    new_product: '🆕',
    price_drop: '💰',
    back_in_stock: '📦',
    order_update: '🚚'
  };
  return icons[type] || '🔔';
}
