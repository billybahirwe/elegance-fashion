import { navigateTo } from '../lib/router.js';
import { supabase } from '../lib/supabase.js';
import { getSessionData } from '../utils/helpers.js';

export function Header() {
  return `
    <header class="site-header">
      <div class="container">
        <div class="header-content">
          <div class="logo" onclick="window.navigateTo('/')">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" stroke="currentColor" stroke-width="2"/>
              <path d="M20 8L26 16H14L20 8Z" fill="currentColor"/>
              <path d="M16 20H24V28H16V20Z" fill="currentColor"/>
            </svg>
            <span>Elegant Commerce</span>
          </div>

          <nav class="main-nav">
            <button class="nav-toggle" onclick="window.toggleMobileMenu()">
              <span></span>
              <span></span>
              <span></span>
            </button>

            <ul class="nav-menu" id="navMenu">
              <li><a href="/" onclick="window.navigateTo('/'); return false;">Home</a></li>
              <li><a href="/products" onclick="window.navigateTo('/products'); return false;">Shop</a></li>
              <li><a href="/request" onclick="window.navigateTo('/request'); return false;">Post Request</a></li>
              <li><a href="/track" onclick="window.navigateTo('/track'); return false;">Track Order</a></li>
              <li><a href="/contact" onclick="window.navigateTo('/contact'); return false;">Contact</a></li>
              <li class="notification-item">
                <button onclick="window.navigateTo('/notifications')" class="notification-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  <span class="notification-badge" id="notificationBadge"></span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  `;
}

export function initHeader() {
  window.navigateTo = navigateTo;

  window.toggleMobileMenu = () => {
    const menu = document.getElementById('navMenu');
    menu.classList.toggle('active');
  };

  checkUnreadNotifications();
}

async function checkUnreadNotifications() {
  const customer = getSessionData('customer');
  if (!customer) return;

  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('customer_id', customer.id)
      .eq('is_read', false);

    if (!error && data !== null) {
      const badge = document.getElementById('notificationBadge');
      if (badge && data > 0) {
        badge.textContent = data;
        badge.style.display = 'block';
      }
    }
  } catch (error) {
    console.error('Error checking notifications:', error);
  }
}
