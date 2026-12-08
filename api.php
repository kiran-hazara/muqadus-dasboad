<?php
// ========================================================
// Muqadus Installment Management - PHP Backend API
// Handles CRUD operations for Customers & Installments
// ========================================================

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/config/db.php';

$action = $_GET['action'] ?? $_POST['action'] ?? '';
$rawInput = file_get_contents('php://input');
$jsonBody = [];
if (!empty($rawInput)) {
    $decoded = json_decode($rawInput, true);
    if (is_array($decoded)) {
        $jsonBody = $decoded;
    }
}
$data = !empty($jsonBody) ? $jsonBody : $_POST;

function sendJson($payload, int $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($payload);
    exit;
}

try {
    switch ($action) {
        case 'list':
            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'customers' => getAllCustomersFromStorage(),
            ]);
            break;

        case 'add_customer':
            $name = trim((string)($data['name'] ?? ''));
            $phone = trim((string)($data['phone'] ?? ''));
            $cnic = trim((string)($data['cnic'] ?? ''));
            $productName = trim((string)($data['productName'] ?? ''));
            $totalPrice = (float)($data['totalPrice'] ?? 0);
            $advancePayment = (float)($data['advancePayment'] ?? 0);
            $totalInstallments = (int)($data['totalInstallments'] ?? 0);
            $guarantorName = trim((string)($data['guarantorName'] ?? ''));
            $guarantorPhone = trim((string)($data['guarantorPhone'] ?? ''));
            $address = trim((string)($data['address'] ?? ''));
            $notes = trim((string)($data['notes'] ?? ''));
            $createdAt = trim((string)($data['createdAt'] ?? date('Y-m-d')));
            if (!isValidIsoDate($createdAt)) {
                $createdAt = date('Y-m-d');
            }

            if ($name === '' || $phone === '' || $productName === '' || $totalPrice <= 0 || $totalInstallments <= 0) {
                sendJson(['success' => false, 'message' => 'Please fill in all required fields accurately.'], 400);
            }
            if ($advancePayment < 0 || $advancePayment > $totalPrice) {
                sendJson(['success' => false, 'message' => 'Advance payment must be between 0 and the Total Price.'], 400);
            }

            $remaining = $totalPrice - $advancePayment;
            $expectedPerInstallment = $totalInstallments > 0 ? (float)ceil($remaining / $totalInstallments) : 0.0;

            $existing = getAllCustomersFromStorage();
            $maxIdNum = 1000;
            foreach ($existing as $c) {
                $num = (int)preg_replace('/\D/', '', (string)($c['id'] ?? ''));
                if ($num > $maxIdNum) {
                    $maxIdNum = $num;
                }
            }
            $customerCode = 'CUST-' . ($maxIdNum + 1);

            if ($storageMode === 'mysql' && $pdo instanceof PDO) {
                $stmt = $pdo->prepare("
                    INSERT INTO customers (customer_code, name, phone, cnic, product_name, total_price, advance_payment, total_installments, expected_per_installment, guarantor_name, guarantor_phone, address, notes, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ");
                $stmt->execute([
                    $customerCode, $name, $phone, $cnic, $productName,
                    $totalPrice, $advancePayment, $totalInstallments, $expectedPerInstallment,
                    $guarantorName, $guarantorPhone, $address, $notes, $createdAt
                ]);
            } else {
                $newCustomer = [
                    'id' => $customerCode,
                    'name' => $name,
                    'phone' => $phone,
                    'cnic' => $cnic,
                    'productName' => $productName,
                    'totalPrice' => $totalPrice,
                    'advancePayment' => $advancePayment,
                    'totalInstallments' => $totalInstallments,
                    'expectedPerInstallment' => $expectedPerInstallment,
                    'createdAt' => $createdAt,
                    'guarantorName' => $guarantorName,
                    'guarantorPhone' => $guarantorPhone,
                    'address' => $address,
                    'notes' => $notes,
                    'installments' => [],
                ];
                array_unshift($existing, $newCustomer);
                saveCustomersToJsonStorage($existing);
            }

            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'customerCode' => $customerCode,
                'customers' => getAllCustomersFromStorage(),
            ]);
            break;

        case 'add_payment':
            $customerCode = trim((string)($data['customerId'] ?? ''));
            $amount = (float)($data['amount'] ?? 0);
            $date = trim((string)($data['date'] ?? date('Y-m-d')));
            $receiptNo = trim((string)($data['receiptNo'] ?? ''));
            $paymentMethod = trim((string)($data['paymentMethod'] ?? 'Cash'));
            $note = trim((string)($data['note'] ?? ''));

            if ($customerCode === '' || $amount <= 0 || $date === '') {
                sendJson(['success' => false, 'message' => 'Customer, valid amount, and date are required.'], 400);
            }
            if (!isValidIsoDate($date)) {
                sendJson(['success' => false, 'message' => 'Invalid payment date. Please enter a valid 4-digit year (e.g. 2026-12-08).'], 400);
            }
            if ($receiptNo === '') {
                $receiptNo = 'REC-' . rand(1000, 9999);
            }
            $dayOfWeek = computeDayOfWeekName($date);
            $paymentCode = 'PAY-' . $customerCode . '-' . substr((string)round(microtime(true) * 1000), -5);

            if ($storageMode === 'mysql' && $pdo instanceof PDO) {
                $cStmt = $pdo->prepare("SELECT * FROM customers WHERE customer_code = ?");
                $cStmt->execute([$customerCode]);
                $custRow = $cStmt->fetch();
                if (!$custRow) {
                    sendJson(['success' => false, 'message' => 'Customer record not found.'], 404);
                }
                $dbCustomerId = (int)$custRow['id'];

                $sumStmt = $pdo->prepare("SELECT COALESCE(SUM(amount), 0) AS total_paid, COUNT(*) AS cnt FROM installments WHERE customer_id = ?");
                $sumStmt->execute([$dbCustomerId]);
                $sumInfo = $sumStmt->fetch();

                $totalPaidBefore = (float)$custRow['advance_payment'] + (float)$sumInfo['total_paid'];
                $remainingBefore = max(0, (float)$custRow['total_price'] - $totalPaidBefore);
                if ($remainingBefore <= 0) {
                    sendJson(['success' => false, 'message' => 'This customer account is already completed and cleared.'], 400);
                }

                $newRemaining = max(0, $remainingBefore - $amount);
                $installmentNo = ((int)$sumInfo['cnt']) + 1;

                $iStmt = $pdo->prepare("
                    INSERT INTO installments (payment_code, customer_id, installment_no, amount, payment_date, day_of_week, receipt_no, payment_method, note, remaining_after)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ");
                $iStmt->execute([
                    $paymentCode, $dbCustomerId, $installmentNo, $amount, $date,
                    $dayOfWeek, $receiptNo, $paymentMethod, $note, $newRemaining
                ]);
            } else {
                $existing = getAllCustomersFromStorage();
                $foundIndex = -1;
                foreach ($existing as $idx => $c) {
                    if ($c['id'] === $customerCode) {
                        $foundIndex = $idx;
                        break;
                    }
                }
                if ($foundIndex === -1) {
                    sendJson(['success' => false, 'message' => 'Customer record not found.'], 404);
                }

                $cust = $existing[$foundIndex];
                $paidInst = 0.0;
                foreach ($cust['installments'] ?? [] as $inst) {
                    $paidInst += (float)$inst['amount'];
                }
                $remainingBefore = max(0, (float)$cust['totalPrice'] - ((float)$cust['advancePayment'] + $paidInst));
                if ($remainingBefore <= 0) {
                    sendJson(['success' => false, 'message' => 'This customer account is already completed and cleared.'], 400);
                }

                $newRemaining = max(0, $remainingBefore - $amount);
                $installmentNo = count($cust['installments'] ?? []) + 1;

                $existing[$foundIndex]['installments'][] = [
                    'id' => $paymentCode,
                    'installmentNo' => $installmentNo,
                    'amount' => $amount,
                    'date' => $date,
                    'dayOfWeek' => $dayOfWeek,
                    'receiptNo' => $receiptNo,
                    'paymentMethod' => $paymentMethod,
                    'note' => $note,
                    'remainingAfter' => $newRemaining,
                ];
                saveCustomersToJsonStorage($existing);
            }

            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'paymentId' => $paymentCode,
                'customers' => getAllCustomersFromStorage(),
            ]);
            break;

        case 'delete_customer':
            $customerCode = trim((string)($data['customerId'] ?? ''));
            if ($customerCode === '') {
                sendJson(['success' => false, 'message' => 'Customer ID is required.'], 400);
            }

            if ($storageMode === 'mysql' && $pdo instanceof PDO) {
                $stmt = $pdo->prepare("DELETE FROM customers WHERE customer_code = ?");
                $stmt->execute([$customerCode]);
            } else {
                $existing = getAllCustomersFromStorage();
                $existing = array_values(array_filter($existing, fn($c) => ($c['id'] ?? '') !== $customerCode));
                saveCustomersToJsonStorage($existing);
            }

            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'customers' => getAllCustomersFromStorage(),
            ]);
            break;

        case 'delete_payment':
            $customerCode = trim((string)($data['customerId'] ?? ''));
            $paymentCode = trim((string)($data['paymentId'] ?? ''));
            if ($customerCode === '' || $paymentCode === '') {
                sendJson(['success' => false, 'message' => 'Customer ID and Payment ID are required.'], 400);
            }

            if ($storageMode === 'mysql' && $pdo instanceof PDO) {
                $cStmt = $pdo->prepare("SELECT * FROM customers WHERE customer_code = ?");
                $cStmt->execute([$customerCode]);
                $custRow = $cStmt->fetch();
                if ($custRow) {
                    $dbCustomerId = (int)$custRow['id'];
                    $delStmt = $pdo->prepare("DELETE FROM installments WHERE customer_id = ? AND payment_code = ?");
                    $delStmt->execute([$dbCustomerId, $paymentCode]);

                    // Recalculate installment_no and remaining_after chronologically
                    $remRowsStmt = $pdo->prepare("SELECT * FROM installments WHERE customer_id = ? ORDER BY id ASC");
                    $remRowsStmt->execute([$dbCustomerId]);
                    $remRows = $remRowsStmt->fetchAll();

                    $running = max(0, (float)$custRow['total_price'] - (float)$custRow['advance_payment']);
                    $updStmt = $pdo->prepare("UPDATE installments SET installment_no = ?, remaining_after = ? WHERE id = ?");
                    foreach ($remRows as $idx => $r) {
                        $running = max(0, $running - (float)$r['amount']);
                        $updStmt->execute([$idx + 1, $running, (int)$r['id']]);
                    }
                }
            } else {
                $existing = getAllCustomersFromStorage();
                foreach ($existing as $idx => $cust) {
                    if ($cust['id'] === $customerCode) {
                        $filtered = array_values(array_filter($cust['installments'] ?? [], fn($i) => ($i['id'] ?? '') !== $paymentCode));
                        $running = max(0, (float)$cust['totalPrice'] - (float)$cust['advancePayment']);
                        foreach ($filtered as $k => $inst) {
                            $running = max(0, $running - (float)$inst['amount']);
                            $filtered[$k]['installmentNo'] = $k + 1;
                            $filtered[$k]['remainingAfter'] = $running;
                        }
                        $existing[$idx]['installments'] = $filtered;
                        break;
                    }
                }
                saveCustomersToJsonStorage($existing);
            }

            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'customers' => getAllCustomersFromStorage(),
            ]);
            break;

        case 'import_backup':
            $imported = $data['customers'] ?? null;
            if (!is_array($imported)) {
                sendJson(['success' => false, 'message' => 'Invalid backup payload.'], 400);
            }

            if ($storageMode === 'mysql' && $pdo instanceof PDO) {
                $pdo->beginTransaction();
                $pdo->exec("DELETE FROM installments");
                $pdo->exec("DELETE FROM customers");

                $custStmt = $pdo->prepare("
                    INSERT INTO customers (customer_code, name, phone, cnic, product_name, total_price, advance_payment, total_installments, expected_per_installment, guarantor_name, guarantor_phone, address, notes, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ");
                $instStmt = $pdo->prepare("
                    INSERT INTO installments (payment_code, customer_id, installment_no, amount, payment_date, day_of_week, receipt_no, payment_method, note, remaining_after)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ");

                foreach (array_reverse($imported) as $c) {
                    $code = (string)($c['id'] ?? ('CUST-' . rand(1000, 9999)));
                    $custStmt->execute([
                        $code,
                        (string)($c['name'] ?? 'Customer'),
                        (string)($c['phone'] ?? ''),
                        (string)($c['cnic'] ?? ''),
                        (string)($c['productName'] ?? 'Item'),
                        (float)($c['totalPrice'] ?? 0),
                        (float)($c['advancePayment'] ?? 0),
                        max(1, (int)($c['totalInstallments'] ?? 1)),
                        (float)($c['expectedPerInstallment'] ?? 0),
                        (string)($c['guarantorName'] ?? ''),
                        (string)($c['guarantorPhone'] ?? ''),
                        (string)($c['address'] ?? ''),
                        (string)($c['notes'] ?? ''),
                        (string)($c['createdAt'] ?? date('Y-m-d')),
                    ]);
                    $dbCustomerId = (int)$pdo->lastInsertId();
                    foreach ($c['installments'] ?? [] as $idx => $inst) {
                        $instStmt->execute([
                            (string)($inst['id'] ?? ('PAY-' . $code . '-' . ($idx + 1))),
                            $dbCustomerId,
                            (int)($inst['installmentNo'] ?? ($idx + 1)),
                            (float)($inst['amount'] ?? 0),
                            (string)($inst['date'] ?? date('Y-m-d')),
                            (string)($inst['dayOfWeek'] ?? computeDayOfWeekName($inst['date'] ?? date('Y-m-d'))),
                            (string)($inst['receiptNo'] ?? 'REC-0000'),
                            (string)($inst['paymentMethod'] ?? 'Cash'),
                            (string)($inst['note'] ?? ''),
                            (float)($inst['remainingAfter'] ?? 0),
                        ]);
                    }
                }
                $pdo->commit();
            } else {
                saveCustomersToJsonStorage($imported);
            }

            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'customers' => getAllCustomersFromStorage(),
            ]);
            break;

        case 'reset_demo':
            if ($storageMode === 'mysql' && $pdo instanceof PDO) {
                $pdo->exec("DELETE FROM installments");
                $pdo->exec("DELETE FROM customers");
                seedMySqlDemoData($pdo);
            } else {
                saveCustomersToJsonStorage(getDemoCustomersList());
            }

            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'customers' => getAllCustomersFromStorage(),
            ]);
            break;

        case 'clear_all':
            if ($storageMode === 'mysql' && $pdo instanceof PDO) {
                $pdo->exec("DELETE FROM installments");
                $pdo->exec("DELETE FROM customers");
                $pdo->prepare("INSERT INTO app_meta (meta_key, meta_value) VALUES ('seeded', '1') ON DUPLICATE KEY UPDATE meta_value = '1'")->execute();
            } else {
                saveCustomersToJsonStorage([]);
            }

            sendJson([
                'success' => true,
                'storageMode' => $storageMode,
                'customers' => [],
            ]);
            break;

        default:
            sendJson(['success' => false, 'message' => 'Unknown API action.'], 400);
    }
} catch (Throwable $e) {
    if ($pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    sendJson(['success' => false, 'message' => $e->getMessage()], 500);
}
