<?php
// ========================================================
// Muqadus Installment Management - Database & Core Config
// Mirrors muqadusstore/config/db.php structure with auto-setup
// and automatic JSON file fallback if MySQL is stopped.
// ========================================================

if (php_sapi_name() !== 'cli' && session_status() === PHP_SESSION_NONE) {
    $savePath = session_save_path();
    if (!empty($savePath) && is_writable($savePath)) {
        @session_start();
    } else {
        @session_save_path(sys_get_temp_dir());
        @session_start();
    }
}

define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'muqadus_installments');
define('CURRENCY', 'Rs. ');
define('STORE_NAME', 'Muqadus Electronic Store');
define('STORE_PHONE', '0300-0000000');
define('STORE_ADDRESS', 'Main Market, Lahore Road');
define('JSON_STORAGE_FILE', __DIR__ . '/../data/customers.json');

$pdo = null;
$storageMode = 'json';
$dbErrorMessage = '';

// Attempt MySQL PDO Connection & Auto-Setup
try {
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    // Connect to MySQL server first so database can be created automatically if missing
    $serverDsn = "mysql:host=" . DB_HOST . ";charset=utf8mb4";
    $pdo = new PDO($serverDsn, DB_USER, DB_PASS, $options);
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `" . DB_NAME . "` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `" . DB_NAME . "`");

    ensureMySqlSchema($pdo);
    $storageMode = 'mysql';
} catch (PDOException $e) {
    $pdo = null;
    $storageMode = 'json';
    $dbErrorMessage = $e->getMessage();
    ensureJsonStorageExists();
}

// Global Helper Functions (Matching muqadusstore/config/db.php)
function formatPrice($amount) {
    return CURRENCY . number_format((float)$amount, 0);
}

function sanitize($data) {
    return htmlspecialchars(trim((string)$data), ENT_QUOTES, 'UTF-8');
}

function getDemoCustomersList() {
    return [
        [
            'id' => 'CUST-1001',
            'name' => 'Muhammad Tariq',
            'phone' => '0300-1234567',
            'cnic' => '35201-1234567-1',
            'productName' => 'Haier Inverter Refrigerator (14 cu.ft)',
            'totalPrice' => 145000,
            'advancePayment' => 35000,
            'totalInstallments' => 11,
            'expectedPerInstallment' => 10000,
            'createdAt' => '2026-08-15',
            'guarantorName' => 'Akram Sheikh (Brother)',
            'guarantorPhone' => '0321-7654321',
            'address' => 'Street # 4, Bilal Gunj, Lahore',
            'notes' => 'Agreed payment date is the 15th of each calendar month.',
            'installments' => [
                ['id' => 'PAY-1001-1', 'installmentNo' => 1, 'amount' => 10000, 'date' => '2026-09-15', 'dayOfWeek' => 'Tuesday', 'receiptNo' => 'REC-8841', 'paymentMethod' => 'Cash', 'note' => 'First installment paid on time', 'remainingAfter' => 100000],
                ['id' => 'PAY-1001-2', 'installmentNo' => 2, 'amount' => 10000, 'date' => '2026-10-15', 'dayOfWeek' => 'Thursday', 'receiptNo' => 'REC-9012', 'paymentMethod' => 'Cash', 'note' => 'Second installment received', 'remainingAfter' => 90000],
                ['id' => 'PAY-1001-3', 'installmentNo' => 3, 'amount' => 10000, 'date' => '2026-11-15', 'dayOfWeek' => 'Sunday', 'receiptNo' => 'REC-9245', 'paymentMethod' => 'EasyPaisa', 'note' => 'Digital transfer via EasyPaisa', 'remainingAfter' => 80000],
            ],
        ],
        [
            'id' => 'CUST-1002',
            'name' => 'Usman Ali Khan',
            'phone' => '0312-9876543',
            'cnic' => '35202-9876543-3',
            'productName' => 'Honda CD 70cc (Red 2026)',
            'totalPrice' => 160000,
            'advancePayment' => 60000,
            'totalInstallments' => 10,
            'expectedPerInstallment' => 10000,
            'createdAt' => '2026-05-10',
            'guarantorName' => 'Zubair Khan (Uncle)',
            'guarantorPhone' => '0333-1122334',
            'address' => 'Apartment 302, Gulberg III, Lahore',
            'notes' => 'Registration document released upon 50% clearance.',
            'installments' => [
                ['id' => 'PAY-1002-1', 'installmentNo' => 1, 'amount' => 10000, 'date' => '2026-06-10', 'dayOfWeek' => 'Wednesday', 'receiptNo' => 'REC-8001', 'paymentMethod' => 'Cash', 'note' => 'Installment #1', 'remainingAfter' => 90000],
                ['id' => 'PAY-1002-2', 'installmentNo' => 2, 'amount' => 10000, 'date' => '2026-07-10', 'dayOfWeek' => 'Friday', 'receiptNo' => 'REC-8205', 'paymentMethod' => 'Bank Transfer', 'note' => 'Online HBL Transfer', 'remainingAfter' => 80000],
                ['id' => 'PAY-1002-3', 'installmentNo' => 3, 'amount' => 10000, 'date' => '2026-08-10', 'dayOfWeek' => 'Monday', 'receiptNo' => 'REC-8419', 'paymentMethod' => 'Cash', 'note' => 'Installment #3', 'remainingAfter' => 70000],
                ['id' => 'PAY-1002-4', 'installmentNo' => 4, 'amount' => 10000, 'date' => '2026-09-10', 'dayOfWeek' => 'Thursday', 'receiptNo' => 'REC-8730', 'paymentMethod' => 'Cash', 'note' => 'Installment #4', 'remainingAfter' => 60000],
                ['id' => 'PAY-1002-5', 'installmentNo' => 5, 'amount' => 10000, 'date' => '2026-10-10', 'dayOfWeek' => 'Saturday', 'receiptNo' => 'REC-8980', 'paymentMethod' => 'Cash', 'note' => 'Half amount cleared', 'remainingAfter' => 50000],
                ['id' => 'PAY-1002-6', 'installmentNo' => 6, 'amount' => 10000, 'date' => '2026-11-10', 'dayOfWeek' => 'Tuesday', 'receiptNo' => 'REC-9150', 'paymentMethod' => 'Cash', 'note' => 'Installment #6', 'remainingAfter' => 40000],
            ],
        ],
        [
            'id' => 'CUST-1003',
            'name' => 'Hamza Farooq',
            'phone' => '0345-4567890',
            'cnic' => '35101-5544332-1',
            'productName' => 'iPhone 15 Pro Max (256GB Titanium)',
            'totalPrice' => 280000,
            'advancePayment' => 80000,
            'totalInstallments' => 5,
            'expectedPerInstallment' => 40000,
            'createdAt' => '2026-06-01',
            'guarantorName' => 'Farooq Ahmed',
            'guarantorPhone' => '0301-4455667',
            'address' => 'DHA Phase 5, Sector C, Lahore',
            'notes' => 'All 5 scheduled installments completed and paid in full.',
            'installments' => [
                ['id' => 'PAY-1003-1', 'installmentNo' => 1, 'amount' => 40000, 'date' => '2026-07-01', 'dayOfWeek' => 'Wednesday', 'receiptNo' => 'REC-8110', 'paymentMethod' => 'Bank Transfer', 'note' => 'Meezan Bank Deposit', 'remainingAfter' => 160000],
                ['id' => 'PAY-1003-2', 'installmentNo' => 2, 'amount' => 40000, 'date' => '2026-08-01', 'dayOfWeek' => 'Saturday', 'receiptNo' => 'REC-8340', 'paymentMethod' => 'Bank Transfer', 'note' => 'Meezan Bank Deposit', 'remainingAfter' => 120000],
                ['id' => 'PAY-1003-3', 'installmentNo' => 3, 'amount' => 40000, 'date' => '2026-09-01', 'dayOfWeek' => 'Tuesday', 'receiptNo' => 'REC-8600', 'paymentMethod' => 'Bank Transfer', 'note' => 'Meezan Bank Deposit', 'remainingAfter' => 80000],
                ['id' => 'PAY-1003-4', 'installmentNo' => 4, 'amount' => 40000, 'date' => '2026-10-01', 'dayOfWeek' => 'Thursday', 'receiptNo' => 'REC-8890', 'paymentMethod' => 'Bank Transfer', 'note' => 'Meezan Bank Deposit', 'remainingAfter' => 40000],
                ['id' => 'PAY-1003-5', 'installmentNo' => 5, 'amount' => 40000, 'date' => '2026-11-01', 'dayOfWeek' => 'Sunday', 'receiptNo' => 'REC-9100', 'paymentMethod' => 'Bank Transfer', 'note' => 'Final Installment - Account Fully Cleared', 'remainingAfter' => 0],
            ],
        ],
    ];
}

function ensureMySqlSchema(PDO $pdo) {
    $pdo->exec("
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");

    $pdo->exec("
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `app_meta` (
            `meta_key` VARCHAR(100) PRIMARY KEY,
            `meta_value` VARCHAR(255) DEFAULT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");

    // Seed demo customers only once on very first run
    $seeded = $pdo->query("SELECT meta_value FROM app_meta WHERE meta_key = 'seeded'")->fetchColumn();
    if ($seeded === false) {
        $count = (int)$pdo->query("SELECT COUNT(*) FROM customers")->fetchColumn();
        if ($count === 0) {
            seedMySqlDemoData($pdo);
        } else {
            $pdo->prepare("INSERT INTO app_meta (meta_key, meta_value) VALUES ('seeded', '1') ON DUPLICATE KEY UPDATE meta_value = '1'")->execute();
        }
    }
}

function seedMySqlDemoData(PDO $pdo) {
    $demo = getDemoCustomersList();
    $custStmt = $pdo->prepare("
        INSERT INTO customers (customer_code, name, phone, cnic, product_name, total_price, advance_payment, total_installments, expected_per_installment, guarantor_name, guarantor_phone, address, notes, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");
    $instStmt = $pdo->prepare("
        INSERT INTO installments (payment_code, customer_id, installment_no, amount, payment_date, day_of_week, receipt_no, payment_method, note, remaining_after)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    foreach ($demo as $cust) {
        $custStmt->execute([
            $cust['id'],
            $cust['name'],
            $cust['phone'],
            $cust['cnic'],
            $cust['productName'],
            $cust['totalPrice'],
            $cust['advancePayment'],
            $cust['totalInstallments'],
            $cust['expectedPerInstallment'],
            $cust['guarantorName'],
            $cust['guarantorPhone'],
            $cust['address'],
            $cust['notes'],
            $cust['createdAt']
        ]);
        $dbCustomerId = (int)$pdo->lastInsertId();
        foreach ($cust['installments'] as $inst) {
            $instStmt->execute([
                $inst['id'],
                $dbCustomerId,
                $inst['installmentNo'],
                $inst['amount'],
                $inst['date'],
                $inst['dayOfWeek'],
                $inst['receiptNo'],
                $inst['paymentMethod'],
                $inst['note'],
                $inst['remainingAfter']
            ]);
        }
    }

    $pdo->prepare("INSERT INTO app_meta (meta_key, meta_value) VALUES ('seeded', '1') ON DUPLICATE KEY UPDATE meta_value = '1'")->execute();
}

function ensureJsonStorageExists() {
    $dir = dirname(JSON_STORAGE_FILE);
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    if (!file_exists(JSON_STORAGE_FILE)) {
        file_put_contents(JSON_STORAGE_FILE, json_encode(getDemoCustomersList(), JSON_PRETTY_PRINT));
    }
}

function getAllCustomersFromStorage() {
    global $pdo, $storageMode;

    if ($storageMode === 'mysql' && $pdo instanceof PDO) {
        $custRows = $pdo->query("SELECT * FROM customers ORDER BY id DESC")->fetchAll();
        $instRows = $pdo->query("SELECT * FROM installments ORDER BY installment_no ASC, id ASC")->fetchAll();

        $instByCustomer = [];
        foreach ($instRows as $row) {
            $cid = (int)$row['customer_id'];
            $rawDate = (string)($row['payment_date'] ?? '');
            $fixedDate = repairIsoDateValue($rawDate);
            $dayOfWeek = $row['day_of_week'];
            if ($fixedDate !== $rawDate) {
                $dayOfWeek = computeDayOfWeekName($fixedDate);
                $upd = $pdo->prepare("UPDATE installments SET payment_date = ?, day_of_week = ? WHERE id = ?");
                $upd->execute([$fixedDate, $dayOfWeek, (int)$row['id']]);
            }
            $instByCustomer[$cid][] = [
                'id' => $row['payment_code'],
                'installmentNo' => (int)$row['installment_no'],
                'amount' => (float)$row['amount'],
                'date' => $fixedDate,
                'dayOfWeek' => $dayOfWeek,
                'receiptNo' => $row['receipt_no'],
                'paymentMethod' => $row['payment_method'],
                'note' => $row['note'] ?? '',
                'remainingAfter' => (float)$row['remaining_after'],
            ];
        }

        $result = [];
        foreach ($custRows as $c) {
            $cid = (int)$c['id'];
            $rawCreated = (string)($c['created_at'] ?? '');
            $fixedCreated = repairIsoDateValue($rawCreated);
            if ($fixedCreated !== $rawCreated) {
                $updC = $pdo->prepare("UPDATE customers SET created_at = ? WHERE id = ?");
                $updC->execute([$fixedCreated, $cid]);
            }
            $result[] = [
                'id' => $c['customer_code'],
                'name' => $c['name'],
                'phone' => $c['phone'],
                'cnic' => $c['cnic'] ?? '',
                'productName' => $c['product_name'],
                'totalPrice' => (float)$c['total_price'],
                'advancePayment' => (float)$c['advance_payment'],
                'totalInstallments' => (int)$c['total_installments'],
                'expectedPerInstallment' => (float)$c['expected_per_installment'],
                'createdAt' => $fixedCreated,
                'guarantorName' => $c['guarantor_name'] ?? '',
                'guarantorPhone' => $c['guarantor_phone'] ?? '',
                'address' => $c['address'] ?? '',
                'notes' => $c['notes'] ?? '',
                'installments' => $instByCustomer[$cid] ?? [],
            ];
        }
        return $result;
    }

    ensureJsonStorageExists();
    $raw = file_get_contents(JSON_STORAGE_FILE);
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        return [];
    }

    $changed = false;
    foreach ($decoded as $idx => $cust) {
        $rawCreated = (string)($cust['createdAt'] ?? '');
        $fixedCreated = repairIsoDateValue($rawCreated);
        if ($fixedCreated !== $rawCreated) {
            $decoded[$idx]['createdAt'] = $fixedCreated;
            $changed = true;
        }
        if (isset($cust['installments']) && is_array($cust['installments'])) {
            foreach ($cust['installments'] as $k => $inst) {
                $rawD = (string)($inst['date'] ?? '');
                $fixedD = repairIsoDateValue($rawD);
                if ($fixedD !== $rawD) {
                    $decoded[$idx]['installments'][$k]['date'] = $fixedD;
                    $decoded[$idx]['installments'][$k]['dayOfWeek'] = computeDayOfWeekName($fixedD);
                    $changed = true;
                }
            }
        }
    }
    if ($changed) {
        saveCustomersToJsonStorage($decoded);
    }

    return $decoded;
}

function isValidIsoDate($dateStr) {
    if (!preg_match('/^(20\d{2})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/', (string)$dateStr, $m)) {
        return false;
    }
    return checkdate((int)$m[2], (int)$m[3], (int)$m[1]);
}

function repairIsoDateValue($dateStr) {
    $dateStr = trim((string)$dateStr);
    if (isValidIsoDate($dateStr)) {
        return $dateStr;
    }
    if (preg_match('/^(\d+)-(\d{1,2})-(\d{1,2})$/', $dateStr, $m)) {
        $year = (int)$m[1];
        $month = (int)$m[2];
        $day = (int)$m[3];
        if ($year < 2000 || $year > 2099) {
            $year = (int)date('Y');
        }
        if ($month >= 1 && $month <= 12 && $day >= 1 && $day <= 31 && checkdate($month, $day, $year)) {
            return sprintf('%04d-%02d-%02d', $year, $month, $day);
        }
    }
    return date('Y-m-d');
}

function saveCustomersToJsonStorage(array $customers) {
    ensureJsonStorageExists();
    file_put_contents(JSON_STORAGE_FILE, json_encode(array_values($customers), JSON_PRETTY_PRINT), LOCK_EX);
}

function computeDayOfWeekName($dateStr) {
    $ts = strtotime($dateStr);
    return $ts !== false ? date('l', $ts) : 'Monday';
}
