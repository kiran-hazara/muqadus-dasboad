-- ========================================================
-- Muqadus Electronic Store - Installment Management Database
-- Database Name: muqadus_installments
-- ========================================================

CREATE DATABASE IF NOT EXISTS `muqadus_installments` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `muqadus_installments`;

-- 1. Customers Table
CREATE TABLE IF NOT EXISTS `customers` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `customer_code` VARCHAR(30) NOT NULL UNIQUE,
    `name` VARCHAR(150) NOT NULL,
    `phone` VARCHAR(50) NOT NULL,
    `cnic` VARCHAR(50) DEFAULT NULL,
    `product_name` VARCHAR(255) NOT NULL,
    `total_price` DECIMAL(12,2) NOT NULL,
    `advance_payment` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `total_installments` INT NOT NULL DEFAULT 1,
    `expected_per_installment` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `guarantor_name` VARCHAR(150) DEFAULT NULL,
    `guarantor_phone` VARCHAR(50) DEFAULT NULL,
    `address` TEXT DEFAULT NULL,
    `notes` TEXT DEFAULT NULL,
    `created_at` DATE NOT NULL,
    `created_timestamp` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Installments Table
CREATE TABLE IF NOT EXISTS `installments` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `payment_code` VARCHAR(50) NOT NULL UNIQUE,
    `customer_id` INT NOT NULL,
    `installment_no` INT NOT NULL,
    `amount` DECIMAL(12,2) NOT NULL,
    `payment_date` DATE NOT NULL,
    `day_of_week` VARCHAR(20) NOT NULL,
    `receipt_no` VARCHAR(50) NOT NULL,
    `payment_method` VARCHAR(50) NOT NULL DEFAULT 'Cash',
    `note` TEXT DEFAULT NULL,
    `remaining_after` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. App Settings / Initialization Marker
CREATE TABLE IF NOT EXISTS `app_meta` (
    `meta_key` VARCHAR(100) PRIMARY KEY,
    `meta_value` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ========================================================
-- Sample Initial Data
-- ========================================================

INSERT INTO `customers` (`id`, `customer_code`, `name`, `phone`, `cnic`, `product_name`, `total_price`, `advance_payment`, `total_installments`, `expected_per_installment`, `guarantor_name`, `guarantor_phone`, `address`, `notes`, `created_at`) VALUES
(1, 'CUST-1001', 'Muhammad Tariq', '0300-1234567', '35201-1234567-1', 'Haier Inverter Refrigerator (14 cu.ft)', 145000.00, 35000.00, 11, 10000.00, 'Akram Sheikh (Brother)', '0321-7654321', 'Street # 4, Bilal Gunj, Lahore', 'Agreed payment date is the 15th of each calendar month.', '2026-08-15'),
(2, 'CUST-1002', 'Usman Ali Khan', '0312-9876543', '35202-9876543-3', 'Honda CD 70cc (Red 2026)', 160000.00, 60000.00, 10, 10000.00, 'Zubair Khan (Uncle)', '0333-1122334', 'Apartment 302, Gulberg III, Lahore', 'Registration document released upon 50% clearance.', '2026-05-10'),
(3, 'CUST-1003', 'Hamza Farooq', '0345-4567890', '35101-5544332-1', 'iPhone 15 Pro Max (256GB Titanium)', 280000.00, 80000.00, 5, 40000.00, 'Farooq Ahmed', '0301-4455667', 'DHA Phase 5, Sector C, Lahore', 'All 5 scheduled installments completed and paid in full.', '2026-06-01')
ON DUPLICATE KEY UPDATE `customer_code` = `customer_code`;

INSERT INTO `installments` (`payment_code`, `customer_id`, `installment_no`, `amount`, `payment_date`, `day_of_week`, `receipt_no`, `payment_method`, `note`, `remaining_after`) VALUES
('PAY-1001-1', 1, 1, 10000.00, '2026-09-15', 'Tuesday', 'REC-8841', 'Cash', 'First installment paid on time', 100000.00),
('PAY-1001-2', 1, 2, 10000.00, '2026-10-15', 'Thursday', 'REC-9012', 'Cash', 'Second installment received', 90000.00),
('PAY-1001-3', 1, 3, 10000.00, '2026-11-15', 'Sunday', 'REC-9245', 'EasyPaisa', 'Digital transfer via EasyPaisa', 80000.00),

('PAY-1002-1', 2, 1, 10000.00, '2026-06-10', 'Wednesday', 'REC-8001', 'Cash', 'Installment #1', 90000.00),
('PAY-1002-2', 2, 2, 10000.00, '2026-07-10', 'Friday', 'REC-8205', 'Bank Transfer', 'Online HBL Transfer', 80000.00),
('PAY-1002-3', 2, 3, 10000.00, '2026-08-10', 'Monday', 'REC-8419', 'Cash', 'Installment #3', 70000.00),
('PAY-1002-4', 2, 4, 10000.00, '2026-09-10', 'Thursday', 'REC-8730', 'Cash', 'Installment #4', 60000.00),
('PAY-1002-5', 2, 5, 10000.00, '2026-10-10', 'Saturday', 'REC-8980', 'Cash', 'Half amount cleared', 50000.00),
('PAY-1002-6', 2, 6, 10000.00, '2026-11-10', 'Tuesday', 'REC-9150', 'Cash', 'Installment #6', 40000.00),

('PAY-1003-1', 3, 1, 40000.00, '2026-07-01', 'Wednesday', 'REC-8110', 'Bank Transfer', 'Meezan Bank Deposit', 160000.00),
('PAY-1003-2', 3, 2, 40000.00, '2026-08-01', 'Saturday', 'REC-8340', 'Bank Transfer', 'Meezan Bank Deposit', 120000.00),
('PAY-1003-3', 3, 3, 40000.00, '2026-09-01', 'Tuesday', 'REC-8600', 'Bank Transfer', 'Meezan Bank Deposit', 80000.00),
('PAY-1003-4', 3, 4, 40000.00, '2026-10-01', 'Thursday', 'REC-8890', 'Bank Transfer', 'Meezan Bank Deposit', 40000.00),
('PAY-1003-5', 3, 5, 40000.00, '2026-11-01', 'Sunday', 'REC-9100', 'Bank Transfer', 'Final Installment - Account Fully Cleared', 0.00)
ON DUPLICATE KEY UPDATE `payment_code` = `payment_code`;

INSERT INTO `app_meta` (`meta_key`, `meta_value`) VALUES ('seeded', '1')
ON DUPLICATE KEY UPDATE `meta_value` = `meta_value`;
