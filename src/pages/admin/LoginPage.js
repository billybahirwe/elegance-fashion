import { supabase } from '../../lib/supabase.js';
import { showNotification } from '../../utils/helpers.js';

export async function AdminLoginPage() {
  return `
    <div class="admin-login-page">
      <div class="login-container">
        <div class="login-card card">
          <div class="login-header">
            <h1>Admin Login</h1>
            <p>Access the admin dashboard</p>
          </div>

          <form id="loginForm" onsubmit="window.adminLogin(event)">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" name="email" required autocomplete="username">
            </div>

            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" name="password" required autocomplete="current-password">
            </div>

            <button type="submit" class="btn btn-accent btn-lg btn-block" id="loginBtn">
              Login
            </button>
          </form>

          <p class="text-small text-muted text-center mt-3">
            Contact support if you've forgotten your password
          </p>
        </div>
      </div>
    </div>
  `;
}

export function initAdminLoginPage() {
  window.adminLogin = async (event) => {
    event.preventDefault();

    const btn = document.getElementById('loginBtn');
    btn.disabled = true;
    btn.textContent = 'Logging in...';

    try {
      const formData = new FormData(event.target);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.get('email'),
        password: formData.get('password')
      });

      if (error) throw error;

      showNotification('Login successful!', 'success');
      window.navigateTo('/admin/dashboard');

    } catch (error) {
      console.error('Login error:', error);
      showNotification(error.message || 'Login failed. Please check your credentials.', 'error');
      btn.disabled = false;
      btn.textContent = 'Login';
    }
  };
}
