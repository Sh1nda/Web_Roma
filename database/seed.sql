SET client_encoding = 'UTF8';

-- ADMIN USER
INSERT INTO "User" (email, password, name, role, "createdAt", "updatedAt")
VALUES (
    'admin@sneakerstore.com',
    '$2a$10$uQ1mQ8p0xkYpZx7BqXc9Uu0kzQ0wQ9Yg8xJqv8zjYy2mV8u0yXx3e',
    'Admin',
    'ADMIN',
    NOW(),
    NOW()
);

-- CATEGORIES
INSERT INTO "Category" (name, slug, "createdAt", "updatedAt")
VALUES
    ('Кроссовки', 'sneakers', NOW(), NOW()),
    ('Баскетбольная обувь', 'basketball', NOW(), NOW()),
    ('Беговые кроссовки', 'running', NOW(), NOW()),
    ('Одежда', 'clothing', NOW(), NOW()),
    ('Аксессуары', 'accessories', NOW(), NOW());

-- PRODUCTS
INSERT INTO "Product" (name, slug, description, price, stock, "imageUrl", "categoryId", "createdAt", "updatedAt")
VALUES
    ('Nike Air Max 97', 'nike-air-max-97',
     'Легендарные кроссовки Nike Air Max 97 с волнообразным дизайном и воздушной подушкой по всей длине.',
     199.00, 15, '/images/air-max-97.jpg', 1, NOW(), NOW()),

    ('Adidas Yeezy Boost 350 V2', 'yeezy-boost-350-v2',
     'Одна из самых популярных моделей Yeezy с фирменной подошвой Boost.',
     299.00, 8, '/images/yeezy-350.jpg', 1, NOW(), NOW()),

    ('Jordan 1 Retro High', 'jordan-1-retro-high',
     'Культовые баскетбольные кроссовки Jordan 1 в классической расцветке.',
     249.00, 12, '/images/jordan-1.jpg', 2, NOW(), NOW()),

    ('Nike ZoomX Vaporfly Next%', 'nike-zoomx-vaporfly',
     'Профессиональные беговые кроссовки для максимальной скорости и эффективности.',
     239.00, 10, '/images/vaporfly.jpg', 3, NOW(), NOW()),

    ('Футболка Nike Sportswear', 'nike-sportswear-tee',
     'Классическая хлопковая футболка Nike для повседневного стиля.',
     39.90, 50, '/images/nike-tee.jpg', 4, NOW(), NOW()),

    ('Кепка Adidas Originals', 'adidas-originals-cap',
     'Стильная кепка Adidas Originals с логотипом Trefoil.',
     29.90, 40, '/images/adidas-cap.jpg', 5, NOW(), NOW());
