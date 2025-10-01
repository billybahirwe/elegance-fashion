import { supabase } from '../lib/supabase.js';
import { uploadFile, showNotification } from '../utils/helpers.js';

export async function RequestPage() {
  return `
    <div class="request-page">
      <div class="container">
        <div class="page-header text-center">
          <h1>Post a Product Request</h1>
          <p>Can't find what you're looking for? Tell us what you need and we'll source it for you.</p>
        </div>

        <div class="request-form-container">
          <form id="requestForm" onsubmit="window.submitRequest(event)" class="card">
            <div class="form-group">
              <label class="form-label">Your Name *</label>
              <input type="text" name="customer_name" required>
            </div>

            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" name="customer_phone" placeholder="+256..." required>
              <span class="form-hint">We'll contact you when we find your item</span>
            </div>

            <div class="form-group">
              <label class="form-label">Email (Optional)</label>
              <input type="email" name="customer_email">
            </div>

            <div class="form-group">
              <label class="form-label">Product Title *</label>
              <input type="text" name="title" placeholder="e.g., Gold plated chain necklace" required>
            </div>

            <div class="form-group">
              <label class="form-label">Detailed Description *</label>
              <textarea
                name="description"
                rows="6"
                placeholder="Describe the product you're looking for in detail (style, size, color, material, etc.)"
                required
              ></textarea>
              <span class="form-hint">The more details you provide, the better we can match your request</span>
            </div>

            <div class="form-group">
              <label class="form-label">Your Budget (UGX)</label>
              <input type="number" name="preferred_price_ugx" placeholder="e.g., 50000" min="0">
              <span class="form-hint">Optional: Help us find options within your budget</span>
            </div>

            <div class="form-group">
              <label class="form-label">Preferred Delivery Region</label>
              <input type="text" name="preferred_region" placeholder="e.g., Kampala, Nakawa">
            </div>

            <div class="form-group">
              <label class="form-label">Reference Images (Optional)</label>
              <input
                type="file"
                id="requestImages"
                accept="image/*"
                multiple
                onchange="window.handleRequestImagePreview(event)"
              >
              <span class="form-hint">Upload photos of similar products if you have any (max 5 images)</span>
              <div id="imagePreviewContainer" class="image-preview-grid"></div>
            </div>

            <button type="submit" class="btn btn-accent btn-lg btn-block" id="submitRequestBtn">
              Submit Request
            </button>

            <p class="text-small text-muted text-center mt-3">
              We'll review your request and get back to you within 24-48 hours
            </p>
          </form>
        </div>
      </div>
    </div>
  `;
}

export function initRequestPage() {
  window.handleRequestImagePreview = (event) => {
    const files = Array.from(event.target.files).slice(0, 5);
    const container = document.getElementById('imagePreviewContainer');

    container.innerHTML = '';

    files.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const preview = document.createElement('div');
        preview.className = 'image-preview-item';
        preview.innerHTML = `
          <img src="${e.target.result}" alt="Preview ${index + 1}">
          <button type="button" class="remove-image" onclick="window.removeRequestImage(${index})">&times;</button>
        `;
        container.appendChild(preview);
      };
      reader.readAsDataURL(file);
    });
  };

  window.removeRequestImage = (index) => {
    const input = document.getElementById('requestImages');
    const dt = new DataTransfer();
    const files = Array.from(input.files);

    files.forEach((file, i) => {
      if (i !== index) dt.items.add(file);
    });

    input.files = dt.files;
    window.handleRequestImagePreview({ target: input });
  };

  window.submitRequest = async (event) => {
    event.preventDefault();

    const btn = document.getElementById('submitRequestBtn');
    btn.disabled = true;
    btn.textContent = 'Submitting...';

    try {
      const formData = new FormData(event.target);
      const imageFiles = Array.from(document.getElementById('requestImages').files);

      const imageUrls = [];
      if (imageFiles.length > 0) {
        for (const file of imageFiles) {
          const url = await uploadFile(file, 'requests', 'request-images');
          imageUrls.push(url);
        }
      }

      const requestData = {
        customer_name: formData.get('customer_name'),
        customer_phone: formData.get('customer_phone'),
        customer_email: formData.get('customer_email') || null,
        title: formData.get('title'),
        description: formData.get('description'),
        preferred_price_ugx: formData.get('preferred_price_ugx') ? parseInt(formData.get('preferred_price_ugx')) : null,
        preferred_region: formData.get('preferred_region') || null,
        image_urls: imageUrls
      };

      const { error } = await supabase
        .from('product_requests')
        .insert(requestData);

      if (error) throw error;

      showNotification('Your request has been submitted successfully! We\'ll contact you soon.', 'success');

      event.target.reset();
      document.getElementById('imagePreviewContainer').innerHTML = '';

      setTimeout(() => {
        window.navigateTo('/');
      }, 2000);

    } catch (error) {
      console.error('Request submission error:', error);
      showNotification('Failed to submit request. Please try again.', 'error');
      btn.disabled = false;
      btn.textContent = 'Submit Request';
    }
  };
}
