USE inventory;

INSERT INTO users (id, email, password_hash, name_en, name_ru) VALUES
  (1, 'manager@inventory.test', '3c4c3eb96a74c3ab8d8c8866718ca44b:d81b17e76e06e4db55b2fd022322eea753f41c62521ec2e39d4ce8e71d618c66ecd8ec857a8296945e5ed8bdd5be955c8826df62d8bd66c6aa2f890b85b92a3b', 'Inventory manager', 'Менеджер склада');

INSERT INTO warehouses (id, name_en, name_ru, lat, lng) VALUES
  (1, 'Kyiv, Khreshchatyk Street', 'Киев, улица Крещатик', 50.445, 30.5204),
  (2, 'Kyiv, Maidan Nezalezhnosti', 'Киев, Майдан Независимости', 50.4501, 30.5234),
  (3, 'Dnipro, Heroiv Maidanu Square', 'Днепр, площадь Героев Майдана', 48.4647, 35.0462),
  (4, 'Lviv, Rynok Square', 'Львов, площадь Рынок', 49.8419, 24.0315);

INSERT INTO orders (id, title_en, title_ru, description_en, description_ru, date, warehouse_id) VALUES
  (1, 'Office monitors for the second floor', 'Мониторы для офиса на втором этаже', 'Monitors for the new workstations', 'Мониторы для новых рабочих мест', '2026-04-06 10:15:00', 1),
  (2, 'Laptops for the sales department', 'Ноутбуки для отдела продаж', 'Laptops for the new sales managers', 'Ноутбуки для новых менеджеров по продажам', '2026-06-29 12:09:33', 3),
  (3, 'Phones for the support team', 'Телефоны для службы поддержки', 'Phones for the support line', 'Телефоны для линии поддержки', '2026-09-06 09:40:12', 4),
  (4, 'Equipment for the new warehouse on Maidan Nezalezhnosti: monitors and laptops for the staff', 'Оборудование для нового склада на Майдане Независимости: мониторы и ноутбуки для сотрудников', 'Monitors and laptops for the warehouse staff', 'Мониторы и ноутбуки для сотрудников склада', '2026-10-12 16:20:45', 2);

INSERT INTO product_groups (id, name_en, name_ru) VALUES
  (1, 'Second floor workstations', 'Рабочие места на втором этаже'),
  (2, 'Design team', 'Команда дизайнеров'),
  (3, 'Sales department', 'Отдел продаж'),
  (4, 'Support team', 'Служба поддержки'),
  (5, 'Logistics department', 'Отдел логистики');

INSERT INTO employees (id, name) VALUES
  (1, 'Alexander Khristorozhdestvensky'),
  (2, 'Olena Kovalenko'),
  (3, 'Ivan Petrenko'),
  (4, 'Maria Shevchenko');

INSERT INTO products (id, serial_number, is_new, status, photo, title, type, specification_en, specification_ru, guarantee_start, guarantee_end, date, order_id, group_id, employee_id) VALUES
  (1, 123456789, 1, 'available', '/images/products/monitor.png', 'IRBY 27" IPS QHD', 'Monitors', '27 inch', '27 дюймов', '2026-04-06 00:00:00', '2029-04-06 00:00:00', '2026-04-06 10:15:00', 1, 1, NULL),
  (2, 123456790, 1, 'available', '/images/products/monitor.png', 'IRBY 24" IPS', 'Monitors', '24 inch', '24 дюйма', '2026-04-06 00:00:00', '2029-04-06 00:00:00', '2026-04-06 10:15:00', 1, 1, NULL),
  (3, 123456791, 0, 'repair', '/images/products/monitor.png', 'IRBY 24" IPS', 'Monitors', '24 inch', '24 дюйма', '2026-04-06 00:00:00', '2029-04-06 00:00:00', '2026-04-06 10:15:00', 1, 1, 1),
  (4, 123456792, 1, 'available', '/images/products/monitor.png', 'IRBY 27" IPS', 'Monitors', '27 inch', '27 дюймов', '2026-04-06 00:00:00', '2028-04-06 00:00:00', '2026-04-06 10:15:00', 1, 2, NULL),
  (5, 223456789, 1, 'available', '/images/products/laptop.webp', 'HP 15-fd0 15.6" Core i7', 'Laptops', '15.6 inch', '15,6 дюйма', '2026-06-29 00:00:00', '2029-06-29 00:00:00', '2026-06-29 12:09:33', 2, 3, 2),
  (6, 223456790, 1, 'available', '/images/products/laptop.webp', 'HP 15-fd0 15.6" Core i7', 'Laptops', '15.6 inch', '15,6 дюйма', '2026-06-29 00:00:00', '2029-06-29 00:00:00', '2026-06-29 12:09:33', 2, 3, 3),
  (7, 223456791, 0, 'repair', '/images/products/laptop.webp', 'HP 15-fd0 15.6" Core i3', 'Laptops', '15.6 inch', '15,6 дюйма', '2026-06-29 00:00:00', '2028-06-29 00:00:00', '2026-06-29 12:09:33', 2, 3, NULL),
  (8, 323456789, 1, 'available', '/images/products/phone.avif', 'Samsung Galaxy A55', 'Phones', '128 GB', '128 ГБ', '2026-09-06 00:00:00', '2027-09-06 00:00:00', '2026-09-06 09:40:12', 3, 4, 4),
  (9, 323456790, 1, 'available', '/images/products/phone.avif', 'Samsung Galaxy A55', 'Phones', '128 GB', '128 ГБ', '2026-09-06 00:00:00', '2027-09-06 00:00:00', '2026-09-06 09:40:12', 3, 4, NULL),
  (10, 323456791, 0, 'repair', '/images/products/phone.avif', 'Apple iPhone 15', 'Phones', '128 GB', '128 ГБ', '2026-09-06 00:00:00', '2027-09-06 00:00:00', '2026-09-06 09:40:12', 3, NULL, NULL),
  (11, 123456793, 1, 'available', '/images/products/monitor.png', 'IRBY 34" IPS UltraWide', 'Monitors', '34 inch', '34 дюйма', '2026-10-12 00:00:00', '2029-10-12 00:00:00', '2026-10-12 16:20:45', 4, 5, NULL),
  (12, 123456794, 0, 'repair', '/images/products/monitor.png', 'IRBY 34" IPS UltraWide', 'Monitors', '34 inch', '34 дюйма', '2026-10-12 00:00:00', '2029-10-12 00:00:00', '2026-10-12 16:20:45', 4, 5, NULL),
  (13, 223456792, 1, 'available', '/images/products/laptop.webp', 'HP 15-fd0 15.6" Core i5', 'Laptops', '15.6 inch', '15,6 дюйма', '2026-10-12 00:00:00', '2029-10-12 00:00:00', '2026-10-12 16:20:45', 4, NULL, 1);

INSERT INTO product_prices (product_id, currency, value, is_default) VALUES
  (1, 'USD', 250, 0),
  (1, 'UAH', 11000, 1),
  (2, 'USD', 180, 0),
  (2, 'UAH', 7920, 1),
  (3, 'USD', 180, 0),
  (3, 'UAH', 7920, 1),
  (4, 'USD', 210, 0),
  (4, 'UAH', 9240, 1),
  (5, 'USD', 1100, 0),
  (5, 'UAH', 48400, 1),
  (6, 'USD', 1100, 0),
  (6, 'UAH', 48400, 1),
  (7, 'USD', 850, 0),
  (7, 'UAH', 37400, 1),
  (8, 'USD', 390, 0),
  (8, 'UAH', 17160, 1),
  (9, 'USD', 390, 0),
  (9, 'UAH', 17160, 1),
  (10, 'USD', 750, 0),
  (10, 'UAH', 33000, 1),
  (11, 'USD', 450, 0),
  (11, 'UAH', 19800, 1),
  (12, 'USD', 450, 0),
  (12, 'UAH', 19800, 1),
  (13, 'USD', 980, 0),
  (13, 'UAH', 43120, 1);
