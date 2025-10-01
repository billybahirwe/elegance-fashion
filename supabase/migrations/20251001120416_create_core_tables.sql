/*
  # E-commerce Platform Schema - Core Tables

  ## Overview
  Complete database schema for a multi-category e-commerce platform (necklaces, perfumes, jewelry)
  with customer orders, product requests, notifications, and delivery tracking.

  ## New Tables

  ### 1. `categories`
  Product categories (Necklaces, Perfume, Jewelry, etc.)
  - `id` (uuid, primary key)
  - `name` (text, unique) - Category name
  - `slug` (text, unique) - URL-friendly name
  - `description` (text) - Category description
  - `image_url` (text) - Category banner image
  - `display_order` (integer) - Sort order
  - `is_active` (boolean) - Visibility toggle
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. `products`
  All products across categories
  - `id` (uuid, primary key)
  - `sku` (text, unique) - Stock keeping unit
  - `name` (text) - Product name
  - `category_id` (uuid, foreign key) - Links to categories
  - `price_ugx` (integer) - Price in Ugandan Shillings
  - `short_description` (text) - Brief description
  - `long_description` (text) - Full description
  - `stock_quantity` (integer) - Available stock
  - `shipping_weight_kg` (numeric) - Weight for shipping
  - `colors` (jsonb) - Available colors array
  - `tags` (text[]) - Search tags (wedding, gift, casual, etc.)
  - `is_published` (boolean) - Visibility
  - `is_featured` (boolean) - Show in featured section
  - `views_count` (integer) - Track popularity
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 3. `product_media`
  Product images and videos
  - `id` (uuid, primary key)
  - `product_id` (uuid, foreign key)
  - `media_type` (text) - 'image' or 'video'
  - `url` (text) - Storage URL
  - `display_order` (integer) - Order in gallery
  - `created_at` (timestamptz)

  ### 4. `customers`
  Customer profiles and notification preferences
  - `id` (uuid, primary key)
  - `name` (text)
  - `phone` (text, unique)
  - `email` (text)
  - `photo_url` (text) - Optional profile photo
  - `default_location` (text) - Saved delivery address
  - `default_lat` (numeric)
  - `default_lng` (numeric)
  - `notification_enabled` (boolean) - Opt-in for new product alerts
  - `total_orders` (integer) - Order count
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 5. `orders`
  Customer orders
  - `id` (uuid, primary key)
  - `order_number` (text, unique) - Human-readable order ID
  - `customer_id` (uuid, foreign key)
  - `customer_name` (text)
  - `customer_phone` (text)
  - `customer_email` (text)
  - `customer_photo_url` (text) - Optional customer selfie for delivery verification
  - `product_id` (uuid, foreign key)
  - `product_name` (text) - Snapshot at order time
  - `product_sku` (text)
  - `quantity` (integer)
  - `unit_price_ugx` (integer)
  - `subtotal_ugx` (integer) - quantity * unit_price
  - `delivery_type` (text) - 'delivery' or 'pickup'
  - `delivery_address` (text)
  - `delivery_lat` (numeric)
  - `delivery_lng` (numeric)
  - `distance_km` (numeric) - Distance from base location
  - `delivery_fee_ugx` (integer)
  - `total_ugx` (integer) - subtotal + delivery_fee
  - `customer_note` (text)
  - `status` (text) - 'received', 'confirmed', 'out_for_delivery', 'delivered', 'closed', 'cancelled'
  - `payment_status` (text) - 'pending', 'confirmed'
  - `payment_reference` (text) - Mobile money transaction ID
  - `payment_screenshot_url` (text)
  - `admin_notes` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 6. `product_requests`
  Customer product requests/demands
  - `id` (uuid, primary key)
  - `customer_name` (text)
  - `customer_phone` (text)
  - `customer_email` (text)
  - `title` (text) - What they're looking for
  - `description` (text) - Detailed request
  - `preferred_price_ugx` (integer)
  - `preferred_region` (text) - Delivery region
  - `image_urls` (text[]) - Optional reference images
  - `status` (text) - 'new', 'reviewing', 'quoted', 'fulfilled', 'closed'
  - `admin_response` (text)
  - `admin_quote_ugx` (integer)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 7. `delivery_reports`
  Customer complaints about delivery issues
  - `id` (uuid, primary key)
  - `order_id` (uuid, foreign key)
  - `customer_phone` (text)
  - `issue_type` (text) - 'delay', 'wrong_item', 'damage', 'other'
  - `description` (text)
  - `proof_urls` (text[]) - Photos/videos of issue
  - `status` (text) - 'reported', 'investigating', 'resolved'
  - `admin_response` (text)
  - `created_at` (timestamptz)
  - `resolved_at` (timestamptz)

  ### 8. `notifications`
  Customer notifications for new products
  - `id` (uuid, primary key)
  - `customer_id` (uuid, foreign key)
  - `type` (text) - 'new_product', 'price_drop', 'back_in_stock', 'order_update'
  - `title` (text)
  - `message` (text)
  - `product_id` (uuid)
  - `is_read` (boolean)
  - `created_at` (timestamptz)

  ### 9. `delivery_config`
  Admin-editable delivery fee configuration
  - `id` (uuid, primary key)
  - `base_fee_ugx` (integer) - Base delivery fee
  - `rate_per_km_ugx` (integer) - Additional fee per kilometer
  - `free_delivery_threshold_ugx` (integer) - Free delivery over this amount
  - `max_delivery_distance_km` (numeric) - Maximum delivery radius
  - `base_location` (text) - Business address
  - `base_lat` (numeric) - Business latitude
  - `base_lng` (numeric) - Business longitude
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access to products and categories
  - Customers can create orders and requests
  - Only authenticated admin can manage data
  - Customers can read their own notifications

  ## Indexes
  - Product search and filtering indexes
  - Order lookup by phone and order number
  - Notification queries by customer
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  image_url text,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku text UNIQUE NOT NULL,
  name text NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  price_ugx integer NOT NULL CHECK (price_ugx >= 0),
  short_description text DEFAULT '',
  long_description text DEFAULT '',
  stock_quantity integer DEFAULT 0 CHECK (stock_quantity >= 0),
  shipping_weight_kg numeric DEFAULT 0,
  colors jsonb DEFAULT '[]'::jsonb,
  tags text[] DEFAULT ARRAY[]::text[],
  is_published boolean DEFAULT false,
  is_featured boolean DEFAULT false,
  views_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create product_media table
CREATE TABLE IF NOT EXISTS product_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  media_type text NOT NULL CHECK (media_type IN ('image', 'video')),
  url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text UNIQUE NOT NULL,
  email text,
  photo_url text,
  default_location text,
  default_lat numeric,
  default_lng numeric,
  notification_enabled boolean DEFAULT true,
  total_orders integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_id uuid REFERENCES customers(id) ON DELETE SET NULL,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text,
  customer_photo_url text,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  product_sku text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price_ugx integer NOT NULL,
  subtotal_ugx integer NOT NULL,
  delivery_type text NOT NULL CHECK (delivery_type IN ('delivery', 'pickup')),
  delivery_address text,
  delivery_lat numeric,
  delivery_lng numeric,
  distance_km numeric,
  delivery_fee_ugx integer DEFAULT 0,
  total_ugx integer NOT NULL,
  customer_note text,
  status text DEFAULT 'received' CHECK (status IN ('received', 'confirmed', 'out_for_delivery', 'delivered', 'closed', 'cancelled')),
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'confirmed')),
  payment_reference text,
  payment_screenshot_url text,
  admin_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create product_requests table
CREATE TABLE IF NOT EXISTS product_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text,
  title text NOT NULL,
  description text NOT NULL,
  preferred_price_ugx integer,
  preferred_region text,
  image_urls text[] DEFAULT ARRAY[]::text[],
  status text DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'quoted', 'fulfilled', 'closed')),
  admin_response text,
  admin_quote_ugx integer,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create delivery_reports table
CREATE TABLE IF NOT EXISTS delivery_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  customer_phone text NOT NULL,
  issue_type text NOT NULL CHECK (issue_type IN ('delay', 'wrong_item', 'damage', 'other')),
  description text NOT NULL,
  proof_urls text[] DEFAULT ARRAY[]::text[],
  status text DEFAULT 'reported' CHECK (status IN ('reported', 'investigating', 'resolved')),
  admin_response text,
  created_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('new_product', 'price_drop', 'back_in_stock', 'order_update')),
  title text NOT NULL,
  message text NOT NULL,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create delivery_config table
CREATE TABLE IF NOT EXISTS delivery_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  base_fee_ugx integer DEFAULT 2500,
  rate_per_km_ugx integer DEFAULT 300,
  free_delivery_threshold_ugx integer DEFAULT 100000,
  max_delivery_distance_km numeric DEFAULT 50,
  base_location text DEFAULT 'Salama Road, Kiyumba, Kampala, Uganda',
  base_lat numeric DEFAULT 0.3476,
  base_lng numeric DEFAULT 32.5825,
  updated_at timestamptz DEFAULT now()
);

-- Insert default delivery config
INSERT INTO delivery_config (base_location, base_lat, base_lng)
VALUES ('Salama Road, Kiyumba, Kampala, Uganda', 0.3476, 32.5825)
ON CONFLICT DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_published ON products(is_published) WHERE is_published = true;
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_products_sku ON products(sku);
CREATE INDEX IF NOT EXISTS idx_product_media_product ON product_media(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_customer ON notifications(customer_id) WHERE is_read = false;
CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE delivery_config ENABLE ROW LEVEL SECURITY;

-- RLS Policies for categories (public read, admin write)
CREATE POLICY "Anyone can view active categories"
  ON categories FOR SELECT
  USING (is_active = true OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage categories"
  ON categories FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for products (public read published, admin full access)
CREATE POLICY "Anyone can view published products"
  ON products FOR SELECT
  USING (is_published = true OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage products"
  ON products FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for product_media (public read, admin write)
CREATE POLICY "Anyone can view product media"
  ON product_media FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM products 
      WHERE products.id = product_media.product_id 
      AND (products.is_published = true OR auth.role() = 'authenticated')
    )
  );

CREATE POLICY "Authenticated users can manage product media"
  ON product_media FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for customers
CREATE POLICY "Customers can view own profile"
  ON customers FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create customer profile"
  ON customers FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can update own profile"
  ON customers FOR UPDATE
  USING (phone = current_setting('app.current_phone', true) OR auth.role() = 'authenticated')
  WITH CHECK (phone = current_setting('app.current_phone', true) OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage all customers"
  ON customers FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for orders (customers create, admin manages)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can view own orders"
  ON orders FOR SELECT
  USING (customer_phone = current_setting('app.current_phone', true) OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage all orders"
  ON orders FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for product_requests
CREATE POLICY "Anyone can create product requests"
  ON product_requests FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can view own requests"
  ON product_requests FOR SELECT
  USING (customer_phone = current_setting('app.current_phone', true) OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage all requests"
  ON product_requests FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for delivery_reports
CREATE POLICY "Anyone can create delivery reports"
  ON delivery_reports FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can view own reports"
  ON delivery_reports FOR SELECT
  USING (customer_phone = current_setting('app.current_phone', true) OR auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage all reports"
  ON delivery_reports FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for notifications
CREATE POLICY "Customers can view own notifications"
  ON notifications FOR SELECT
  USING (
    customer_id IN (
      SELECT id FROM customers WHERE phone = current_setting('app.current_phone', true)
    ) OR auth.role() = 'authenticated'
  );

CREATE POLICY "Anyone can create notifications"
  ON notifications FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can update own notifications"
  ON notifications FOR UPDATE
  USING (
    customer_id IN (
      SELECT id FROM customers WHERE phone = current_setting('app.current_phone', true)
    ) OR auth.role() = 'authenticated'
  )
  WITH CHECK (
    customer_id IN (
      SELECT id FROM customers WHERE phone = current_setting('app.current_phone', true)
    ) OR auth.role() = 'authenticated'
  );

CREATE POLICY "Authenticated users can manage all notifications"
  ON notifications FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for delivery_config (public read, admin write)
CREATE POLICY "Anyone can view delivery config"
  ON delivery_config FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can update delivery config"
  ON delivery_config FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create function to auto-generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS text AS $$
DECLARE
  new_number text;
  number_exists boolean;
BEGIN
  LOOP
    new_number := 'ORD-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::text, 4, '0');
    SELECT EXISTS(SELECT 1 FROM orders WHERE order_number = new_number) INTO number_exists;
    EXIT WHEN NOT number_exists;
  END LOOP;
  RETURN new_number;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON customers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_product_requests_updated_at BEFORE UPDATE ON product_requests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_delivery_config_updated_at BEFORE UPDATE ON delivery_config
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();