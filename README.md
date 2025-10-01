# Elegant Commerce

A modern, mobile-first e-commerce web application for selling necklaces, perfumes, jewelry, and other fashion products in Uganda.

## Features

### Customer Features
- **Product Catalog**: Browse products by category with search and filters
- **Product Details**: View detailed product information with image galleries and videos
- **Order System**: Simple order form with optional customer photo upload for delivery verification
- **Delivery Calculator**: Automatic distance-based delivery fee calculation for Kampala and Uganda
- **Location Autocomplete**: Smart location search with Uganda-specific suggestions
- **Product Requests**: Submit requests for products you're looking for
- **Order Tracking**: Track order status with detailed timeline
- **Notifications**: Opt-in to receive notifications about new products
- **WhatsApp Integration**: Direct WhatsApp links for quick communication
- **Delivery Reports**: Report issues with orders
- **Mobile Money Payments**: Manual payment via mobile money with screenshot upload

### Admin Features
- **Admin Dashboard**: Overview of orders, products, and requests
- **Order Management**: View and update order statuses
- **Product Management**: Add, edit, and manage products with media uploads
- **Request Management**: Review and respond to customer product requests
- **Delivery Reports**: Handle customer complaints and issues
- **Customer Management**: View customer profiles and order history

## Technology Stack

- **Frontend**: Vanilla JavaScript, Vite
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **Edge Functions**: Supabase Edge Functions
- **Styling**: Custom CSS with modern design system

## Business Configuration

- **Business Phone**: +256758629143
- **Business Email**: billybillybahirwe@gmail.com
- **Base Location**: Salama Road, Kiyumba, Kampala, Uganda
- **Default Delivery Fee**: 2,500 UGX base + 300 UGX per kilometer

## Setup Instructions

### 1. Environment Variables

The `.env` file is already configured with Supabase credentials:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### 2. Database Setup

Database tables are already created via migrations:
- `categories`
- `products`
- `product_media`
- `customers`
- `orders`
- `product_requests`
- `delivery_reports`
- `notifications`
- `delivery_config`

Sample data has been seeded with:
- 5 product categories
- 6 sample products across categories

### 3. Storage Buckets

Create the following storage buckets in Supabase dashboard:
- `products` - For product images and videos (public)
- `customers` - For customer photos (public)
- `requests` - For product request images (public)
- `payments` - For payment screenshots (public)
- `reports` - For delivery issue proof (public)

### 4. Admin Account

Create an admin account in Supabase Auth dashboard:
1. Go to Authentication > Users
2. Click "Add user"
3. Enter email and password
4. This account will have full admin access

### 5. Email Notifications

The Edge Function `send-order-notification` is deployed for email notifications.

For production email delivery, integrate with:
- SendGrid API
- Resend API
- SMTP service

Update the Edge Function to use your preferred email service.

### 6. Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### 7. Deployment

The app can be deployed to:
- **Vercel**: Connect GitHub repo and deploy
- **Netlify**: Connect GitHub repo and deploy
- **Firebase Hosting**: Run `firebase deploy`
- **Any static host**: Upload `dist/` folder

## Customer Notification System

Customers can subscribe to notifications by:
1. Visiting `/notifications` page
2. Entering name and phone number
3. They will receive notifications when new products are added

To send notifications to subscribed customers:
1. When adding a new product, create notification records
2. Customers will see notifications on their notifications page

## Order Flow

1. Customer browses products and clicks "I Want This"
2. Customer fills order form with:
   - Name, phone, email (optional)
   - Optional profile photo for delivery verification
   - Quantity
   - Delivery type (delivery or pickup)
   - Delivery location (if delivery)
3. System calculates delivery fee based on distance
4. Order is created with status "received"
5. Customer sees payment instructions with mobile money number
6. Customer can send order details via WhatsApp
7. Customer transfers payment and can upload screenshot
8. Admin confirms payment in dashboard
9. Admin updates order status through delivery stages
10. Customer can track order on `/track` page

## Product Request Flow

1. Customer visits `/request` page
2. Fills form with product details, budget, and optional images
3. Request is submitted with status "new"
4. Admin receives notification
5. Admin reviews request and can:
   - Quote a price
   - Mark as fulfilled
   - Close request

## Admin Dashboard Access

Access admin at `/admin/login`

Features:
- Dashboard overview with key metrics
- Recent orders list
- Product requests
- Delivery reports
- Order management with status updates
- Product management (placeholder - extend as needed)

## Customization

### Delivery Fee Formula

Edit delivery config in database:
```sql
UPDATE delivery_config SET
  base_fee_ugx = 3000,
  rate_per_km_ugx = 400
WHERE id = (SELECT id FROM delivery_config LIMIT 1);
```

### Adding Categories

```sql
INSERT INTO categories (name, slug, description, is_active, display_order)
VALUES ('Watches', 'watches', 'Premium timepieces', true, 6);
```

### Adding Products

Use admin interface (to be extended) or SQL:
```sql
INSERT INTO products (sku, name, category_id, price_ugx, short_description, stock_quantity, is_published)
VALUES ('WH-001', 'Gold Watch', (SELECT id FROM categories WHERE slug='watches'), 150000, 'Elegant gold watch', 5, true);
```

## Support

For questions or issues:
- WhatsApp: +256758629143
- Email: billybillybahirwe@gmail.com

## License

Proprietary - All rights reserved
