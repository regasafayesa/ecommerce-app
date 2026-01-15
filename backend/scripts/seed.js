import pool from '../database/connection.js';
import bcrypt from 'bcrypt';

async function seed() {
  try {
    console.log('Seeding database...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const adminResult = await pool.query(
      `INSERT INTO users (email, password_hash, name, is_admin, is_verified)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO NOTHING
       RETURNING id`,
      ['admin@example.com', adminPassword, 'Admin User', true, true]
    );

    // Create test user
    const userPassword = await bcrypt.hash('user123', 10);
    await pool.query(
      `INSERT INTO users (email, password_hash, name, is_verified)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING`,
      ['user@example.com', userPassword, 'Test User', true]
    );

    // Create categories
    const categories = [
      { name: 'Smartphones', slug: 'smartphones', description: 'Latest smartphones and mobile devices' },
      { name: 'Laptops', slug: 'laptops', description: 'Laptops and notebooks' },
      { name: 'Tablets', slug: 'tablets', description: 'Tablets and e-readers' },
      { name: 'Accessories', slug: 'accessories', description: 'Phone cases, chargers, and more' },
      { name: 'Headphones', slug: 'headphones', description: 'Audio devices and headphones' }
    ];

    const categoryIds = {};
    for (const category of categories) {
      const result = await pool.query(
        `INSERT INTO categories (name, slug, description)
         VALUES ($1, $2, $3)
         ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
        [category.name, category.slug, category.description]
      );
      if (result.rows[0]) {
        categoryIds[category.slug] = result.rows[0].id;
      }
    }

    // Create products
    const products = [
      {
        title: 'iPhone 15 Pro',
        slug: 'iphone-15-pro',
        description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system.',
        price: 999.00,
        sku: 'IPH15PRO128',
        stock: 50,
        featured: true,
        category: 'smartphones'
      },
      {
        title: 'Samsung Galaxy S24 Ultra',
        slug: 'samsung-galaxy-s24-ultra',
        description: 'Premium Android smartphone with S Pen, 200MP camera, and Snapdragon 8 Gen 3.',
        price: 1199.00,
        sku: 'SGS24U256',
        stock: 30,
        featured: true,
        category: 'smartphones'
      },
      {
        title: 'MacBook Pro 16"',
        slug: 'macbook-pro-16',
        description: 'Powerful laptop with M3 Max chip, 16-inch Liquid Retina XDR display.',
        price: 2499.00,
        sku: 'MBP16M3',
        stock: 25,
        featured: true,
        category: 'laptops'
      },
      {
        title: 'Dell XPS 15',
        slug: 'dell-xps-15',
        description: 'Premium Windows laptop with Intel Core i7, 15.6" OLED display.',
        price: 1799.00,
        sku: 'DLLXPS15',
        stock: 20,
        featured: false,
        category: 'laptops'
      },
      {
        title: 'iPad Pro 12.9"',
        slug: 'ipad-pro-12-9',
        description: 'Professional tablet with M2 chip, 12.9-inch Liquid Retina XDR display.',
        price: 1099.00,
        sku: 'IPDPRO129',
        stock: 40,
        featured: true,
        category: 'tablets'
      },
      {
        title: 'AirPods Pro 2',
        slug: 'airpods-pro-2',
        description: 'Wireless earbuds with Active Noise Cancellation and Spatial Audio.',
        price: 249.00,
        sku: 'APDPRO2',
        stock: 100,
        featured: false,
        category: 'headphones'
      },
      {
        title: 'Sony WH-1000XM5',
        slug: 'sony-wh-1000xm5',
        description: 'Premium noise-cancelling headphones with 30-hour battery life.',
        price: 399.00,
        sku: 'SNYWH1000',
        stock: 60,
        featured: false,
        category: 'headphones'
      },
      {
        title: 'USB-C Charging Cable',
        slug: 'usb-c-charging-cable',
        description: 'High-quality USB-C to USB-C charging cable, 6ft length.',
        price: 19.99,
        sku: 'USBC6FT',
        stock: 200,
        featured: false,
        category: 'accessories'
      },
      {
        title: 'Phone Case - Clear',
        slug: 'phone-case-clear',
        description: 'Transparent protective case compatible with most smartphones.',
        price: 14.99,
        sku: 'PHCASE01',
        stock: 150,
        featured: false,
        category: 'accessories'
      },
      {
        title: 'Wireless Charger',
        slug: 'wireless-charger',
        description: 'Fast wireless charging pad compatible with Qi-enabled devices.',
        price: 29.99,
        sku: 'WRLSCHRG',
        stock: 80,
        featured: false,
        category: 'accessories'
      }
    ];

    for (const product of products) {
      const productResult = await pool.query(
        `INSERT INTO products (title, slug, description, price, sku, stock, featured)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title
         RETURNING id`,
        [product.title, product.slug, product.description, product.price, product.sku, product.stock, product.featured]
      );

      if (productResult.rows[0] && categoryIds[product.category]) {
        const productId = productResult.rows[0].id;
        
        // Link product to category
        await pool.query(
          `INSERT INTO product_categories (product_id, category_id)
           VALUES ($1, $2)
           ON CONFLICT DO NOTHING`,
          [productId, categoryIds[product.category]]
        );

        // Add product images (placeholder URLs)
        await pool.query(
          `INSERT INTO product_images (product_id, url, alt, position)
           VALUES ($1, $2, $3, $4)`,
          [
            productId,
            `https://via.placeholder.com/800x600?text=${encodeURIComponent(product.title)}`,
            product.title,
            0
          ]
        );
      }
    }

    console.log('✅ Database seeded successfully!');
    console.log('\nTest accounts created:');
    console.log('Admin: admin@example.com / admin123');
    console.log('User: user@example.com / user123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
