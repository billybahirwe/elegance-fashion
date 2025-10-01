import './styles/main.css';
import './styles/components.css';
import './styles/pages.css';
import { router } from './lib/router.js';
import { Header, initHeader } from './components/Header.js';
import { Footer } from './components/Footer.js';
import { HomePage } from './pages/HomePage.js';
import { ProductsPage, initProductsPage } from './pages/ProductsPage.js';
import { ProductDetailPage, initProductDetailPage } from './pages/ProductDetailPage.js';
import { RequestPage, initRequestPage } from './pages/RequestPage.js';
import { TrackOrderPage, initTrackOrderPage } from './pages/TrackOrderPage.js';
import { NotificationsPage, initNotificationsPage } from './pages/NotificationsPage.js';
import { ContactPage, initContactPage } from './pages/ContactPage.js';
import { AdminLoginPage, initAdminLoginPage } from './pages/admin/LoginPage.js';
import { AdminDashboardPage, initAdminDashboardPage } from './pages/admin/DashboardPage.js';

async function render(content, initFn = null) {
  const app = document.getElementById('app');
  const isAdminPage = window.location.pathname.startsWith('/admin');

  if (isAdminPage) {
    app.innerHTML = content;
  } else {
    app.innerHTML = `
      ${Header()}
      <main class="main-content">
        ${content}
      </main>
      ${Footer()}
    `;
    initHeader();
  }

  if (initFn) {
    initFn();
  }

  window.scrollTo(0, 0);
}

router.addRoute('/', async (params) => {
  const content = await HomePage();
  render(content);
});

router.addRoute('/products', async (params) => {
  const content = await ProductsPage(params);
  render(content, initProductsPage);
});

router.addRoute('/product/:id', async (params, routeParams) => {
  const content = await ProductDetailPage(params, routeParams);
  render(content, initProductDetailPage);
});

router.addRoute('/request', async (params) => {
  const content = await RequestPage();
  render(content, initRequestPage);
});

router.addRoute('/track', async (params) => {
  const content = await TrackOrderPage(params);
  render(content, initTrackOrderPage);
});

router.addRoute('/notifications', async (params) => {
  const content = await NotificationsPage();
  render(content, initNotificationsPage);
});

router.addRoute('/contact', async (params) => {
  const content = await ContactPage();
  render(content, initContactPage);
});

router.addRoute('/admin/login', async (params) => {
  const content = await AdminLoginPage();
  render(content, initAdminLoginPage);
});

router.addRoute('/admin/dashboard', async (params) => {
  const content = await AdminDashboardPage();
  render(content, initAdminDashboardPage);
});

router.addRoute('/admin/orders', async (params) => {
  render('<div class="container"><h1>Orders Management</h1><p>Full orders management interface would be implemented here with filtering, status updates, and detailed order view.</p></div>');
});

router.addRoute('/admin/products', async (params) => {
  render('<div class="container"><h1>Products Management</h1><p>Full product management interface would be implemented here with add/edit/delete functionality, image uploads, and inventory management.</p></div>');
});

router.addRoute('/admin/requests', async (params) => {
  render('<div class="container"><h1>Product Requests</h1><p>Full request management interface would be implemented here.</p></div>');
});

router.addRoute('/admin/reports', async (params) => {
  render('<div class="container"><h1>Delivery Reports</h1><p>Full reports management interface would be implemented here.</p></div>');
});

router.addRoute('/404', () => {
  render(`
    <div class="container text-center" style="padding: 4rem 0;">
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <button onclick="window.navigateTo('/')" class="btn btn-primary mt-3">
        Go Home
      </button>
    </div>
  `);
});

window.navigateTo = (path) => {
  router.navigate(path);
};

router.handleRoute();
