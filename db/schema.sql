CREATE DATABASE IF NOT EXISTS inventory CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE inventory;

CREATE TABLE users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  name_ru VARCHAR(100) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE = InnoDB;

CREATE TABLE warehouses (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name_en VARCHAR(150) NOT NULL,
  name_ru VARCHAR(150) NOT NULL,
  lat DECIMAL(9, 6) NOT NULL,
  lng DECIMAL(9, 6) NOT NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

CREATE TABLE orders (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title_en VARCHAR(255) NOT NULL,
  title_ru VARCHAR(255) NOT NULL,
  description_en TEXT NOT NULL,
  description_ru TEXT NOT NULL,
  date DATETIME NOT NULL,
  warehouse_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  KEY idx_orders_warehouse (warehouse_id),
  CONSTRAINT fk_orders_warehouse FOREIGN KEY (warehouse_id) REFERENCES warehouses (id) ON DELETE RESTRICT
) ENGINE = InnoDB;

CREATE TABLE product_groups (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name_en VARCHAR(150) NOT NULL,
  name_ru VARCHAR(150) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_product_groups_name_en (name_en)
) ENGINE = InnoDB;

CREATE TABLE employees (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_employees_name (name)
) ENGINE = InnoDB;

CREATE TABLE products (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  serial_number INT UNSIGNED NOT NULL,
  is_new BOOLEAN NOT NULL DEFAULT TRUE,
  status ENUM('available', 'repair') NOT NULL DEFAULT 'available',
  photo VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  type ENUM('Monitors', 'Laptops', 'Phones') NOT NULL,
  specification_en VARCHAR(255) NOT NULL,
  specification_ru VARCHAR(255) NOT NULL,
  guarantee_start DATETIME NOT NULL,
  guarantee_end DATETIME NOT NULL,
  date DATETIME NOT NULL,
  order_id INT UNSIGNED NOT NULL,
  group_id INT UNSIGNED NULL,
  employee_id INT UNSIGNED NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_products_serial_number (serial_number),
  KEY idx_products_type (type),
  KEY idx_products_order (order_id),
  KEY idx_products_group (group_id),
  KEY idx_products_employee (employee_id),
  CONSTRAINT fk_products_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_products_group FOREIGN KEY (group_id) REFERENCES product_groups (id) ON DELETE SET NULL,
  CONSTRAINT fk_products_employee FOREIGN KEY (employee_id) REFERENCES employees (id) ON DELETE SET NULL,
  CONSTRAINT chk_products_guarantee CHECK (guarantee_end >= guarantee_start)
) ENGINE = InnoDB;

CREATE TABLE product_prices (
  product_id INT UNSIGNED NOT NULL,
  currency ENUM('USD', 'UAH') NOT NULL,
  value DECIMAL(12, 2) NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (product_id, currency),
  CONSTRAINT fk_product_prices_product FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
  CONSTRAINT chk_product_prices_value CHECK (value >= 0)
) ENGINE = InnoDB;
