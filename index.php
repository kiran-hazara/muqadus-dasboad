<?php
require_once __DIR__ . '/config/db.php';

$initialCustomers = getAllCustomersFromStorage();
$storageLabel = $storageMode === 'mysql' ? 'Connected: MySQL Database' : 'Connected: PHP File Storage';
$storageColorClass = $storageMode === 'mysql' ? 'text-emerald-600' : 'text-blue-600';
$storageDotClass = $storageMode === 'mysql' ? 'bg-emerald-500' : 'bg-blue-500';

// Server-side Summary Calculations (so PHP renders exact totals immediately)
$phpTotalCustomers = count($initialCustomers);
$phpActiveCustomers = 0;
$phpCompletedCustomers = 0;
$phpTotalExpected = 0.0;
$phpTotalReceived = 0.0;
$phpTotalRemaining = 0.0;
$phpTotalPaidInst = 0;
$phpTotalExpectedInst = 0;

foreach ($initialCustomers as $c) {
    $cPrice = (float)($c['totalPrice'] ?? 0);
    $cAdv = (float)($c['advancePayment'] ?? 0);
    $cInstPaidSum = 0.0;
    $cInstList = is_array($c['installments'] ?? null) ? $c['installments'] : [];
    foreach ($cInstList as $inst) {
        $cInstPaidSum += (float)($inst['amount'] ?? 0);
    }
    $cReceived = $cAdv + $cInstPaidSum;
    $cRemaining = max(0, $cPrice - $cReceived);
    $phpTotalExpected += $cPrice;
    $phpTotalReceived += $cReceived;
    $phpTotalRemaining += $cRemaining;
    $phpTotalPaidInst += count($cInstList);
    $phpTotalExpectedInst += max(1, (int)($c['totalInstallments'] ?? 1));
    if ($cRemaining <= 0) {
        $phpCompletedCustomers++;
    } else {
        $phpActiveCustomers++;
    }
}
$phpRecoveryRate = $phpTotalExpected > 0 ? min(100, (int)round(($phpTotalReceived / $phpTotalExpected) * 100)) : 0;

$phpTotalPaymentsCount = $phpTotalPaidInst;
$phpMonthsMap = [];
foreach ($initialCustomers as $c) {
    foreach ($c['installments'] ?? [] as $inst) {
        $d = (string)($inst['date'] ?? '');
        if (strlen($d) >= 7) {
            $mKey = substr($d, 0, 7);
            $ts = strtotime($d);
            $phpMonthsMap[$mKey] = $ts !== false ? date('F Y', $ts) : $mKey;
        }
    }
}
krsort($phpMonthsMap);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Customer Installment Management Dashboard | <?= STORE_NAME ?></title>
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            admin: {
              primary: '#2563eb',
              'primary-dark': '#1d4ed8',
              'sidebar-bg': '#0f172a',
              'content-bg': '#f8fafc',
              border: '#e2e8f0',
              text: '#0f172a',
              muted: '#64748b'
            }
          }
        }
      }
    }
  </script>

  <!-- Custom CSS for Muqadus Dashboard Design System -->
  <link rel="stylesheet" href="css/custom.css?v=3">
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen antialiased flex flex-col selection:bg-blue-600 selection:text-white">

  <!-- ======================== TOAST NOTIFICATION CONTAINER ======================== -->
  <div id="toast-container" class="fixed top-5 right-5 z-[9999] flex flex-col gap-2.5 max-w-sm pointer-events-auto"></div>

  <!-- ======================== TOP NAVIGATION & HEADER ======================== -->
  <header id="app-header" class="border-b border-slate-200 bg-white sticky top-0 z-30 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        
        <!-- Brand & Logo (Muqadus Store Style) -->
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20 text-white flex-shrink-0">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Muqadus <span class="text-blue-600">Installments</span>
              </h1>
             
            </div>
            <p class="text-xs text-slate-500 font-medium mt-0.5">
              Customer Ledger & Installment Management System
            </p>
          </div>
        </div>

        <!-- Right Quick Controls -->
        <div class="flex items-center gap-2.5 sm:gap-3">
          
          <!-- Live Date & Storage Status -->
          <div class="hidden md:flex flex-col text-right pr-4 border-r border-slate-200">
            <span id="live-datetime" class="text-xs font-mono font-semibold text-slate-700">Loading...</span>
            <span class="text-[11px] <?= $storageColorClass ?> font-semibold flex items-center justify-end gap-1">
              <span class="w-1.5 h-1.5 rounded-full <?= $storageDotClass ?> animate-pulse"></span>
              <?= htmlspecialchars($storageLabel) ?>
            </span>
          </div>

          <!-- Backup & Data Options -->
          <button type="button" onclick="openModal('backup-modal')" title="Data Backup & Restore" class="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </button>

          <!-- Record Payment Button -->
          <button type="button" onclick="openRecordPaymentModal()" class="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all transform active:scale-95">
            <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
            <span>Record Payment</span>
          </button>

          <!-- Add Customer Button -->
          <button type="button" onclick="openAddCustomerModal()" class="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-500/20 transition-all transform active:scale-95">
            <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
            </svg>
            <span>Add Customer</span>
          </button>

        </div>
      </div>
    </div>
  </header>

  <!-- ======================== MAIN CONTENT ======================== -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
    
    <!-- SECTION 1: 4 STAT SUMMARY KPI CARDS -->
    <section id="kpi-section" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      
      <!-- Card 1: Total Expected Amount -->
      <div class="stat-card">
        <div>
          <div id="stat-expected-amount" class="stat-value"><?= formatPrice($phpTotalExpected) ?></div>
          <div class="stat-label">Total Expected</div>
          <div class="text-xs text-slate-400 mt-1">Gross Contract Value</div>
        </div>
        <div class="stat-icon green">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
          </svg>
        </div>
      </div>

      <!-- Card 2: Total Received Amount -->
      <div class="stat-card">
        <div class="flex-1 mr-3">
          <div id="stat-received-amount" class="stat-value text-emerald-600"><?= formatPrice($phpTotalReceived) ?></div>
          <div class="stat-label">Total Received</div>
          <div id="stat-recovery-percent" class="text-xs text-emerald-600 font-semibold mt-1"><?= $phpRecoveryRate ?>% Recovery Rate</div>
          <div class="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden border border-slate-200">
            <div id="stat-recovery-bar" class="h-1.5 rounded-full bg-emerald-500 transition-all duration-500" style="width: <?= $phpRecoveryRate ?>%"></div>
          </div>
        </div>
        <div class="stat-icon blue">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
      </div>

      <!-- Card 3: Total Remaining Balance -->
      <div class="stat-card">
        <div>
          <div id="stat-remaining-amount" class="stat-value text-rose-600"><?= formatPrice($phpTotalRemaining) ?></div>
          <div class="stat-label">Total Remaining</div>
          <div class="text-xs text-slate-400 mt-1">Pending Receivables</div>
        </div>
        <div class="stat-icon amber">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
      </div>

      <!-- Card 4: Total Customers (Clickable to jump to Customer Directory) -->
      <div onclick="jumpToCustomerDirectory('all')" title="Click to view all customers below" class="stat-card cursor-pointer hover:border-blue-300">
        <div>
          <div id="stat-total-customers" class="stat-value text-blue-600"><?= $phpTotalCustomers ?></div>
          <div class="stat-label">Total Customers</div>
          <div id="stat-active-customers" class="text-xs text-slate-500 font-semibold mt-1"><?= $phpActiveCustomers ?> Active &bull; <?= $phpCompletedCustomers ?> Completed</div>
        </div>
        <div class="stat-icon purple">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
        </div>
      </div>

    </section>

    <!-- SECTION 2: SEARCH, FILTER & ACTION BAR -->
    <section id="controls-section" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      
      <!-- Search Input -->
      <div class="relative flex-1 max-w-md">
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <input 
          type="text" 
          id="search-input" 
          placeholder="Search Name, Phone, Product, Day (Monday) or Month (Nov)..." 
          class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition shadow-sm"
        >
      </div>

      <!-- Filter Tabs, Month Filter & Quick Action Export -->
      <div class="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 flex-wrap">
        <select id="month-filter" title="Filter by Payment Month" class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
          <option value="all">All Months</option>
          <?php foreach ($phpMonthsMap as $mKey => $mLabel): ?>
            <option value="<?= htmlspecialchars($mKey) ?>"><?= htmlspecialchars($mLabel) ?></option>
          <?php endforeach; ?>
        </select>

        <div class="inline-flex rounded-xl bg-slate-200/80 p-1 border border-slate-200 text-xs font-bold">
          <button type="button" data-filter="all" class="filter-btn px-3 py-1.5 rounded-lg bg-blue-600 text-white shadow-sm transition">
            All (<span id="filter-all-count"><?= $phpTotalCustomers ?></span>)
          </button>
          <button type="button" data-filter="active" class="filter-btn px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition">
            Active (<span id="filter-active-count"><?= $phpActiveCustomers ?></span>)
          </button>
          <button type="button" data-filter="completed" class="filter-btn px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition">
            Completed (<span id="filter-completed-count"><?= $phpCompletedCustomers ?></span>)
          </button>
        </div>

        <!-- Export CSV Button -->
        <button type="button" onclick="exportCustomersToCSV()" title="Export CSV Report" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold shadow-sm transition">
          <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <span>Export CSV</span>
        </button>
      </div>

    </section>

    <!-- SECTION 2B: INDIVIDUAL CUSTOMER INSTALLMENT CHART (Auto-appears on Search or Chart click) -->
    <section id="customer-search-chart-section" class="hidden admin-card overflow-hidden border-blue-200 shadow-md">
      <!-- Top Header & Customer Switcher -->
      <div class="px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-blue-50 via-white to-slate-50 flex items-center justify-between flex-wrap gap-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h3 id="chart-cust-name" class="text-base sm:text-lg font-extrabold text-slate-900">-</h3>
              <span id="chart-cust-id" class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-200 text-slate-700">-</span>
              <span id="chart-cust-status" class="badge-status badge-active">Active</span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">
              <span id="chart-cust-phone">-</span> &bull; <span id="chart-cust-product" class="text-blue-600 font-semibold">-</span>
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button type="button" id="chart-add-pay-btn" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition">
            <span>+ Record Payment</span>
          </button>
          <button type="button" onclick="closeCustomerChart()" title="Close Chart" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition">
            Close Chart
          </button>
        </div>
      </div>

      <!-- Multiple Matched Customers Selector -->
      <div id="chart-customer-switcher" class="hidden px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-2 flex-wrap text-xs">
        <span class="font-bold text-slate-500 uppercase tracking-wider text-[11px]">Matched Customers:</span>
        <div id="chart-customer-pills" class="flex items-center gap-1.5 flex-wrap"></div>
      </div>

      <!-- Summary Strip -->
      <div class="px-6 py-4 bg-slate-50/70 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500 uppercase">Total Price</div>
          <div id="chart-total-price" class="text-sm font-extrabold text-slate-900 mt-0.5">Rs. 0</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500 uppercase">Advance</div>
          <div id="chart-advance" class="text-sm font-extrabold text-blue-600 mt-0.5">Rs. 0</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500 uppercase">Total Received</div>
          <div id="chart-total-paid" class="text-sm font-extrabold text-emerald-600 mt-0.5">Rs. 0</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500 uppercase">Remaining Balance</div>
          <div id="chart-remaining" class="text-sm font-extrabold text-rose-600 mt-0.5">Rs. 0</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200 col-span-2 sm:col-span-1">
          <div class="text-[11px] font-semibold text-slate-500 uppercase">Installments</div>
          <div id="chart-progress-text" class="text-sm font-extrabold text-slate-900 mt-0.5">0 / 0 Paid</div>
        </div>
      </div>

      <!-- Visual Bar Chart (Installment by Day, Month & Year) -->
      <div class="p-6 border-b border-slate-200 bg-white">
        <div class="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h4 class="text-xs font-bold text-slate-700 uppercase tracking-wider">Installment Payment Chart (Day, Month &amp; Year)</h4>
          <div class="flex items-center gap-4 text-[11px] font-semibold text-slate-500">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-blue-600 inline-block"></span> Paid Installment</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded border border-dashed border-slate-300 bg-slate-50 inline-block"></span> Pending Installment</span>
          </div>
        </div>
        <div id="search-chart-bars" class="flex items-end gap-3 overflow-x-auto pb-2 pt-6 min-h-[210px]"></div>
      </div>

      <!-- Exact Day / Month / Year Breakdown Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th scope="col" class="px-5 py-3">Installment #</th>
              <th scope="col" class="px-5 py-3">Day</th>
              <th scope="col" class="px-5 py-3">Month</th>
              <th scope="col" class="px-5 py-3">Year</th>
              <th scope="col" class="px-5 py-3">Exact Date</th>
              <th scope="col" class="px-5 py-3">Amount Paid</th>
              <th scope="col" class="px-5 py-3">Remaining Balance</th>
              <th scope="col" class="px-5 py-3">Method &amp; Receipt</th>
            </tr>
          </thead>
          <tbody id="search-chart-table-body" class="divide-y divide-slate-100 text-xs"></tbody>
        </table>
        <div id="search-chart-empty" class="hidden py-8 text-center text-xs text-slate-400">
          No installments have been paid by this customer yet.
        </div>
      </div>
    </section>

    <!-- SECTION 3: CUSTOMER DIRECTORY & INSTALLMENT LEDGER TABLE -->
    <section id="customer-table-section" class="admin-card overflow-hidden">
      
      <!-- Table Header Bar with View Switcher -->
      <div class="px-6 py-4 border-b border-slate-200 bg-white flex items-center justify-between flex-wrap gap-3">
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" onclick="switchDirectoryView('customers')" id="view-tab-customers" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-sm transition">
            <span>Customers Directory</span>
            <span id="directory-total-badge" class="px-2 py-0.5 rounded-full text-[11px] bg-white/20 text-white"><?= $phpTotalCustomers ?></span>
          </button>
          <button type="button" onclick="switchDirectoryView('payments')" id="view-tab-payments" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition">
            <span>Installment Day &amp; Month Log</span>
            <span id="payments-log-badge" class="px-2 py-0.5 rounded-full text-[11px] bg-blue-100 text-blue-700"><?= $phpTotalPaymentsCount ?></span>
          </button>
        </div>
        <div id="total-list-count" class="text-xs text-slate-500 font-medium">
          Showing <?= $phpTotalCustomers ?> of <?= $phpTotalCustomers ?> Customers
        </div>
      </div>

      <!-- Table Container (View 1: Customers Directory) -->
      <div id="customers-table-container" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th scope="col" class="px-5 py-3.5">Customer</th>
              <th scope="col" class="px-5 py-3.5">Product Details</th>
              <th scope="col" class="px-5 py-3.5">Total & Received</th>
              <th scope="col" class="px-5 py-3.5">Remaining Balance</th>
              <th scope="col" class="px-5 py-3.5">Installment Progress</th>
              <th scope="col" class="px-5 py-3.5">Last Payment (Day &amp; Month)</th>
              <th scope="col" class="px-5 py-3.5">Status</th>
              <th scope="col" class="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody id="customers-table-body" class="divide-y divide-slate-100 text-sm">
            <?php foreach ($initialCustomers as $c):
              $cPrice = (float)($c['totalPrice'] ?? 0);
              $cAdv = (float)($c['advancePayment'] ?? 0);
              $cInstList = is_array($c['installments'] ?? null) ? $c['installments'] : [];
              $cInstPaid = 0.0;
              foreach ($cInstList as $inst) { $cInstPaid += (float)($inst['amount'] ?? 0); }
              $cRec = $cAdv + $cInstPaid;
              $cRem = max(0, $cPrice - $cRec);
              $cCountPaid = count($cInstList);
              $cTotalInst = max(1, (int)($c['totalInstallments'] ?? 1));
              $cDone = $cRem <= 0;
              $cPct = $cPrice > 0 ? min(100, (int)round(($cRec / $cPrice) * 100)) : 0;
              $parts = preg_split('/\s+/', trim((string)($c['name'] ?? 'C')));
              $initials = strtoupper(substr($parts[0] ?? 'C', 0, 1) . substr($parts[1] ?? '', 0, 1));
              $safeId = htmlspecialchars((string)$c['id'], ENT_QUOTES, 'UTF-8');
              $lastInst = $cCountPaid > 0 ? $cInstList[$cCountPaid - 1] : null;
              $lastTs = $lastInst ? strtotime((string)($lastInst['date'] ?? '')) : strtotime((string)($c['createdAt'] ?? ''));
              $lastDatePretty = $lastTs ? date('d M Y', $lastTs) : '-';
              $lastMonthLabel = $lastTs ? date('F Y', $lastTs) : '';
              $lastDayName = $lastInst ? ($lastInst['dayOfWeek'] ?? ($lastTs ? date('l', $lastTs) : '')) : ($lastTs ? date('l', $lastTs) : '');
            ?>
              <tr class="hover:bg-slate-50/80 transition-colors">
                <td class="px-5 py-4 whitespace-nowrap">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0"><?= htmlspecialchars($initials) ?></div>
                    <div>
                      <div class="font-bold text-slate-900 flex items-center gap-2">
                        <?= htmlspecialchars($c['name']) ?>
                        <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-normal"><?= $safeId ?></span>
                      </div>
                      <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                        <span><?= htmlspecialchars($c['phone']) ?></span>
                        <?php if (!empty($c['cnic'])): ?>
                          <span class="text-slate-300">&bull;</span>
                          <span class="text-slate-500 text-[11px] font-mono"><?= htmlspecialchars($c['cnic']) ?></span>
                        <?php endif; ?>
                      </div>
                    </div>
                  </div>
                </td>
                <td class="px-5 py-4">
                  <div class="text-sm font-semibold text-slate-800 max-w-[200px] truncate"><?= htmlspecialchars($c['productName']) ?></div>
                  <div class="text-xs text-slate-500 mt-0.5">Advance: <span class="text-slate-700 font-medium"><?= formatPrice($cAdv) ?></span></div>
                </td>
                <td class="px-5 py-4 whitespace-nowrap">
                  <div class="text-sm font-bold text-slate-900"><?= formatPrice($cPrice) ?></div>
                  <div class="text-xs text-emerald-600 font-semibold mt-0.5">Received: <?= formatPrice($cRec) ?></div>
                </td>
                <td class="px-5 py-4 whitespace-nowrap">
                  <div class="text-base font-extrabold <?= $cDone ? 'text-emerald-600' : 'text-rose-600' ?>"><?= formatPrice($cRem) ?></div>
                  <div class="text-[11px] text-slate-500"><?= $cDone ? 'Fully Cleared' : 'Outstanding Due' ?></div>
                </td>
                <td class="px-5 py-4 whitespace-nowrap">
                  <div class="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span><?= $cCountPaid ?> of <?= $cTotalInst ?> Paid</span>
                    <span class="text-blue-600 font-bold"><?= $cPct ?>%</span>
                  </div>
                  <div class="w-32 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                    <div class="h-2 rounded-full <?= $cDone ? 'bg-emerald-500' : 'bg-blue-600' ?>" style="width: <?= $cPct ?>%"></div>
                  </div>
                </td>
                <td class="px-5 py-4 whitespace-nowrap">
                  <?php if ($lastInst): ?>
                    <div class="text-xs font-bold text-slate-900"><?= htmlspecialchars($lastDatePretty) ?></div>
                    <div class="flex items-center gap-1 mt-1">
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200"><?= htmlspecialchars($lastDayName) ?></span>
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600"><?= htmlspecialchars($lastMonthLabel) ?></span>
                    </div>
                  <?php else: ?>
                    <div class="text-xs font-medium text-slate-400">No installment yet</div>
                    <div class="text-[11px] text-slate-400 mt-0.5">Reg: <?= htmlspecialchars($lastDatePretty) ?></div>
                  <?php endif; ?>
                </td>
                <td class="px-5 py-4 whitespace-nowrap">
                  <span class="badge-status <?= $cDone ? 'badge-completed' : 'badge-active' ?>"><?= $cDone ? 'Completed' : 'Active' ?></span>
                </td>
                <td class="px-5 py-4 whitespace-nowrap text-right text-xs text-slate-400">Loading actions...</td>
              </tr>
            <?php endforeach; ?>
          </tbody>
          <tfoot id="customers-table-footer" class="<?= $phpTotalCustomers === 0 ? 'hidden' : '' ?> bg-slate-50 border-t-2 border-slate-200 text-xs font-bold text-slate-800">
            <tr>
              <td class="px-5 py-3.5" colspan="2">
                Grand Total (<span id="tfoot-customers-count"><?= $phpTotalCustomers ?> Customers</span>)
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap">
                <div id="tfoot-total-expected" class="text-slate-900"><?= formatPrice($phpTotalExpected) ?></div>
                <div id="tfoot-total-received" class="text-emerald-600 font-semibold">Received: <?= formatPrice($phpTotalReceived) ?></div>
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap">
                <div id="tfoot-total-remaining" class="text-rose-600 text-sm font-extrabold"><?= formatPrice($phpTotalRemaining) ?></div>
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap" colspan="4">
                <span id="tfoot-total-installments" class="text-slate-600"><?= $phpTotalPaidInst ?> of <?= $phpTotalExpectedInst ?> Total Installments Paid</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <!-- View 2: Chronological Installment Log (By Day & Month) -->
      <div id="payments-log-container" class="hidden overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th scope="col" class="px-5 py-3.5">Installment #</th>
              <th scope="col" class="px-5 py-3.5">Customer &amp; Product</th>
              <th scope="col" class="px-5 py-3.5">Exact Date</th>
              <th scope="col" class="px-5 py-3.5">Day of Week</th>
              <th scope="col" class="px-5 py-3.5">Month &amp; Year</th>
              <th scope="col" class="px-5 py-3.5">Amount Paid</th>
              <th scope="col" class="px-5 py-3.5">Receipt &amp; Method</th>
              <th scope="col" class="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody id="payments-log-body" class="divide-y divide-slate-100 text-sm">
          </tbody>
          <tfoot id="payments-log-footer" class="hidden bg-slate-50 border-t-2 border-slate-200 text-xs font-bold text-slate-800">
            <tr>
              <td class="px-5 py-3.5" colspan="5">
                Total Collected (<span id="payments-tfoot-count">0 Installments</span>)
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-emerald-600 text-sm font-extrabold" id="payments-tfoot-amount">Rs. 0</td>
              <td class="px-5 py-3.5" colspan="2"></td>
            </tr>
          </tfoot>
        </table>
        <div id="payments-empty-state" class="hidden py-16 px-4 text-center">
          <h3 class="text-base font-semibold text-slate-800">No Installment Payments Found</h3>
          <p class="text-xs text-slate-500 mt-1">No installment payments match the selected month or search filter.</p>
        </div>
      </div>

      <!-- Empty State -->
      <div id="customers-empty-state" class="hidden py-16 px-4 text-center">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4 border border-slate-200">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
          </svg>
        </div>
        <h3 class="text-base font-semibold text-slate-800">No Customers Found</h3>
        <p class="text-xs text-slate-500 mt-1 max-w-sm mx-auto">No records match your criteria or the database is currently empty.</p>
        <div class="mt-4 flex items-center justify-center gap-3">
          <button type="button" onclick="openAddCustomerModal()" class="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition">
            + Add First Customer
          </button>
          <button type="button" onclick="resetToDemoData()" class="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition">
            Load Sample Data
          </button>
        </div>
      </div>

    </section>

  </main>

  <!-- ======================== FOOTER ======================== -->
  <footer class="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 mt-auto">
    <div class="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
      <p>&copy; <?= STORE_NAME ?> &bull; Installment Management System</p>
      <p class="text-slate-400">Powered by PHP &bull; <?= htmlspecialchars($storageLabel) ?></p>
    </div>
  </footer>

  <!-- ======================== MODAL 1: ADD NEW CUSTOMER ======================== -->
  <div id="add-customer-modal" class="hidden fixed inset-0 z-50 overflow-y-auto modal-backdrop bg-slate-900/50 backdrop-blur-sm flex items-start sm:items-center justify-center p-4" onclick="handleBackdropClick(event, 'add-customer-modal')">
    <div class="modal-dialog relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden my-auto">
      
      <!-- Modal Header -->
      <div class="px-6 py-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
          </div>
          <div>
            <h3 class="text-lg font-bold text-slate-900">Add New Customer</h3>
            <p class="text-xs text-slate-500">Register new customer and set up installment schedule</p>
          </div>
        </div>
        <button type="button" onclick="closeModal('add-customer-modal')" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <!-- Add Customer Form -->
      <form id="add-customer-form" class="p-6 space-y-5">
        
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Customer Full Name <span class="text-rose-500">*</span>
            </label>
            <input type="text" id="cust-name" required placeholder="e.g. Muhammad Tariq" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Phone Number <span class="text-rose-500">*</span>
            </label>
            <input type="tel" id="cust-phone" required placeholder="e.g. 0300-1234567" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              CNIC / National ID
            </label>
            <input type="text" id="cust-cnic" placeholder="e.g. 35201-1234567-1" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Product / Item Name <span class="text-rose-500">*</span>
            </label>
            <input type="text" id="cust-product" required placeholder="e.g. Haier Inverter Refrigerator" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Total Contract Price <span class="text-rose-500">*</span>
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-xs font-bold text-slate-400">Rs.</span>
              <input type="number" id="cust-total-price" required min="1" step="any" placeholder="100000" class="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Advance Deposit
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-xs font-bold text-slate-400">Rs.</span>
              <input type="number" id="cust-advance" min="0" step="any" placeholder="20000" class="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Total Installments <span class="text-rose-500">*</span>
            </label>
            <input type="number" id="cust-installments" required min="1" max="600" placeholder="10" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-600">
          </div>
        </div>

        <!-- LIVE CALCULATION PREVIEW BOX -->
        <div class="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between flex-wrap gap-4">
          <div>
            <span class="text-xs font-bold text-blue-900">Remaining Balance:</span>
            <div id="preview-remaining-balance" class="text-xl font-extrabold text-blue-700 mt-0.5">Rs. 0</div>
          </div>
          <div>
            <span class="text-xs font-bold text-blue-900">Estimated Per Installment:</span>
            <div id="preview-per-installment" class="text-xl font-extrabold text-emerald-600 mt-0.5">Rs. 0</div>
          </div>
        </div>

        <!-- Optional Collapsible Details -->
        <details class="group bg-slate-50 rounded-xl border border-slate-200">
          <summary class="px-4 py-3 cursor-pointer text-xs font-bold text-slate-700 flex items-center justify-between">
            <span>Additional Information: Guarantor & Customer Address</span>
            <span class="text-blue-600 group-open:rotate-180 transition-transform">&#9662;</span>
          </summary>
          <div class="p-4 pt-1 space-y-3 border-t border-slate-200">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">Guarantor Full Name</label>
                <input type="text" id="cust-guarantor-name" placeholder="e.g. Akram Sheikh" class="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-800">
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-slate-600 mb-1">Guarantor Phone Number</label>
                <input type="tel" id="cust-guarantor-phone" placeholder="e.g. 0321-7654321" class="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-800">
              </div>
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-slate-600 mb-1">Customer Permanent Address</label>
              <input type="text" id="cust-address" placeholder="e.g. Street # 4, Bilal Gunj, Lahore" class="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-800">
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-slate-600 mb-1">Contract Notes / Terms</label>
              <input type="text" id="cust-notes" placeholder="e.g. Monthly installment due on the 15th" class="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs text-slate-800">
            </div>
          </div>
        </details>

        <!-- Form Actions -->
        <div class="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
          <button type="button" onclick="closeModal('add-customer-modal')" class="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition">
            Cancel
          </button>
          <button type="submit" class="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition">
            Save Customer
          </button>
        </div>

      </form>
    </div>
  </div>

  <!-- ======================== MODAL 2: RECORD AN INSTALLMENT PAYMENT ======================== -->
  <div id="record-payment-modal" class="hidden fixed inset-0 z-50 overflow-y-auto modal-backdrop bg-slate-900/50 backdrop-blur-sm flex items-start sm:items-center justify-center p-4" onclick="handleBackdropClick(event, 'record-payment-modal')">
    <div class="modal-dialog relative w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden my-auto">
      
      <div class="px-6 py-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
          </div>
          <div>
            <h3 class="text-lg font-bold text-slate-900">Record Installment Payment</h3>
            <p class="text-xs text-slate-500">Add an installment payment and update customer balance</p>
          </div>
        </div>
        <button type="button" onclick="closeModal('record-payment-modal')" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <form id="record-payment-form" class="p-6 space-y-4">
        
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1.5">
            Select Customer <span class="text-rose-500">*</span>
          </label>
          <select id="payment-customer-select" required class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600">
          </select>
        </div>

        <div id="payment-customer-preview" class="hidden p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-500 font-medium">Customer / Item:</span>
            <span class="font-bold text-slate-900"><span id="paypreview-cust-name">-</span> (<span id="paypreview-product" class="text-blue-600">-</span>)</span>
          </div>
          <div class="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-center">
            <div>
              <div class="text-[10px] text-slate-500 font-semibold uppercase">Total Price</div>
              <div id="paypreview-total" class="text-xs font-bold text-slate-900">Rs. 0</div>
            </div>
            <div>
              <div class="text-[10px] text-slate-500 font-semibold uppercase">Total Paid</div>
              <div id="paypreview-paid" class="text-xs font-bold text-emerald-600">Rs. 0</div>
            </div>
            <div>
              <div class="text-[10px] text-slate-500 font-semibold uppercase">Remaining Balance</div>
              <div id="paypreview-remaining" class="text-xs font-extrabold text-rose-600">Rs. 0</div>
            </div>
          </div>
          <div class="text-right text-[11px] text-blue-600 font-bold pt-1" id="paypreview-progress">
            0 of 0 Installments Paid
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Installment Amount <span class="text-rose-500">*</span>
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-xs font-bold text-slate-400">Rs.</span>
              <input type="number" id="payment-amount" required min="1" step="any" placeholder="e.g. 10000" class="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Payment Date <span class="text-rose-500">*</span></span>
              <span class="flex items-center gap-1.5">
                <button type="button" onclick="setPaymentDateToToday()" class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition">Today</button>
                <span id="payment-day-badge" class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
                  Monday
                </span>
              </span>
            </label>
            <input type="date" id="payment-date" min="2000-01-01" max="2099-12-31" required class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Receipt / Voucher #
            </label>
            <input type="text" id="payment-receipt-no" placeholder="REC-1001" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 font-mono">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Payment Method
            </label>
            <select id="payment-method" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium">
              <option value="Cash">Cash</option>
              <option value="EasyPaisa">EasyPaisa</option>
              <option value="JazzCash">JazzCash</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1.5">
            Remarks / Note (Optional)
          </label>
          <input type="text" id="payment-note" placeholder="e.g. Paid on schedule" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600">
        </div>

        <div class="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
          <button type="button" onclick="closeModal('record-payment-modal')" class="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition">
            Cancel
          </button>
          <button type="submit" class="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition">
            Confirm Payment
          </button>
        </div>

      </form>
    </div>
  </div>

  <!-- ======================== MODAL 3: VIEW HISTORY & CUSTOMER LEDGER ======================== -->
  <div id="customer-history-modal" class="hidden fixed inset-0 z-50 overflow-y-auto modal-backdrop bg-slate-900/50 backdrop-blur-sm flex items-start sm:items-center justify-center p-4" onclick="handleBackdropClick(event, 'customer-history-modal')">
    <div class="modal-dialog relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden my-auto">
      
      <div class="px-6 py-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h3 id="history-cust-name" class="text-lg font-bold text-slate-900">-</h3>
              <span id="history-cust-id" class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-200 text-slate-700">-</span>
              <span id="history-status-badge" class="badge-status badge-active">Active</span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
              <span id="history-cust-phone">-</span>
              <span>&bull;</span>
              <span id="history-cust-cnic">-</span>
              <span>&bull;</span>
              <span id="history-cust-product" class="text-blue-600 font-semibold">-</span>
            </p>
          </div>
        </div>
        <button type="button" onclick="closeModal('customer-history-modal')" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <div class="p-6 bg-slate-50/60 border-b border-slate-200">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">Total Contract</div>
            <div id="history-total-price" class="text-base font-bold text-slate-900 mt-0.5">Rs. 0</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">Advance Deposit</div>
            <div id="history-advance" class="text-base font-bold text-blue-600 mt-0.5">Rs. 0</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">Total Received</div>
            <div id="history-total-paid" class="text-base font-bold text-emerald-600 mt-0.5">Rs. 0</div>
          </div>
          <div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
            <div class="text-[11px] font-semibold text-slate-500 uppercase">Remaining Balance</div>
            <div id="history-remaining" class="text-base font-bold text-rose-600 mt-0.5">Rs. 0</div>
          </div>
        </div>
        <div class="flex items-center justify-between mt-3 text-xs text-slate-500 font-medium">
          <span id="history-count-badge">0 of 0 Installments Paid</span>
          <span>Complete payment chronology and running ledger balance</span>
        </div>
        <div id="history-extra-info" class="hidden mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
          <div><span class="font-semibold text-slate-700">Guarantor:</span> <span id="history-guarantor">-</span></div>
          <div><span class="font-semibold text-slate-700">Address:</span> <span id="history-address">-</span></div>
          <div><span class="font-semibold text-slate-700">Notes:</span> <span id="history-notes">-</span></div>
        </div>
      </div>

      <div class="overflow-x-auto max-h-96">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider sticky top-0 backdrop-blur z-10">
              <th scope="col" class="px-4 py-3">#</th>
              <th scope="col" class="px-4 py-3">Date & Day</th>
              <th scope="col" class="px-4 py-3">Receipt / Voucher</th>
              <th scope="col" class="px-4 py-3">Amount Paid</th>
              <th scope="col" class="px-4 py-3">Running Balance</th>
              <th scope="col" class="px-4 py-3">Notes</th>
              <th scope="col" class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody id="history-table-body" class="divide-y divide-slate-100">
          </tbody>
        </table>

        <div id="history-empty-state" class="hidden py-12 text-center text-slate-400">
          <p class="text-sm font-medium">No installment payments recorded yet for this customer.</p>
          <p class="text-xs text-slate-400 mt-1">Advance payment was recorded at time of registration.</p>
        </div>
      </div>

      <div class="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
        <div class="text-xs text-slate-500">
          Deleting a record automatically updates the customer balance and ledger.
        </div>
        <button type="button" onclick="closeModal('customer-history-modal')" class="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition">
          Close
        </button>
      </div>

    </div>
  </div>

  <!-- ======================== MODAL 4: PRINTABLE RECEIPT / VOUCHER ======================== -->
  <div id="printable-receipt-modal" class="hidden fixed inset-0 z-50 overflow-y-auto modal-backdrop bg-slate-900/50 backdrop-blur-sm flex items-start sm:items-center justify-center p-4" onclick="handleBackdropClick(event, 'printable-receipt-modal')">
    <div class="modal-dialog relative w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-auto">
      
      <div class="no-print px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
          <h3 class="text-sm font-bold text-slate-900">Official Installment Receipt</h3>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="triggerBrowserPrint()" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            <span>Print Receipt</span>
          </button>
          <button type="button" onclick="closeModal('printable-receipt-modal')" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>

      <div id="printable-receipt-card" class="p-6 sm:p-8 bg-white text-slate-900">
        
        <div class="border-b-2 border-slate-900 pb-4 text-center">
          <h2 class="text-2xl font-black uppercase tracking-wider text-slate-900"><?= STORE_NAME ?></h2>
          <p class="text-xs text-slate-600 font-medium mt-0.5"><?= STORE_ADDRESS ?> &bull; Phone: <?= STORE_PHONE ?></p>
          <p class="text-xs font-bold text-slate-700 mt-1 uppercase tracking-wide">Computerized Customer Installment Receipt</p>
        </div>

        <div class="flex items-center justify-between text-xs py-3 border-b border-dashed border-slate-300">
          <div>
            <span class="text-slate-500 font-semibold">Receipt No:</span>
            <span id="receipt-voucher-no" class="font-mono font-bold text-slate-900 ml-1">REC-XXXX</span>
          </div>
          <div>
            <span class="text-slate-500 font-semibold">Date:</span>
            <span id="receipt-date" class="font-bold text-slate-900 ml-1">-</span>
            <span id="receipt-day" class="text-slate-600 text-[11px] ml-1">(-)</span>
          </div>
        </div>

        <div class="my-4 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1.5">
          <div class="flex justify-between">
            <span class="text-slate-500">Customer Name:</span>
            <span id="receipt-cust-name" class="font-bold text-slate-900">-</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Phone / CNIC:</span>
            <span>
              <span id="receipt-cust-phone" class="font-medium text-slate-800">-</span>
              <span class="text-slate-300 mx-1">|</span>
              <span id="receipt-cust-cnic" class="font-mono text-slate-700">-</span>
            </span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Customer ID:</span>
            <span id="receipt-cust-id" class="font-mono text-slate-700">-</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">Address:</span>
            <span id="receipt-cust-address" class="text-slate-700">-</span>
          </div>
        </div>

        <table class="w-full text-xs text-left border-collapse my-3">
          <thead>
            <tr class="border-y border-slate-900 bg-slate-100 font-bold text-slate-800">
              <th class="py-2 px-2">Description</th>
              <th class="py-2 px-2 text-right">Amount (PKR)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr>
              <td class="py-2 px-2">
                <div class="font-bold text-slate-900" id="receipt-product-name">-</div>
                <div class="text-[11px] text-slate-500">Total Contract Value</div>
              </td>
              <td class="py-2 px-2 text-right font-bold" id="receipt-total-price">Rs. 0</td>
            </tr>
            <tr>
              <td class="py-2 px-2 text-slate-600">Advance / Booking Deposit</td>
              <td class="py-2 px-2 text-right font-medium text-slate-700" id="receipt-advance">Rs. 0</td>
            </tr>
            <tr class="bg-blue-50/70 font-bold text-slate-900">
              <td class="py-2 px-2">
                <span id="receipt-payment-title">Current Installment Payment</span>
                <span id="receipt-installment-count" class="text-[10px] text-blue-700 ml-1.5 font-normal">(1 of 10)</span>
              </td>
              <td class="py-2 px-2 text-right text-emerald-700 text-sm" id="receipt-amount-paid">Rs. 0</td>
            </tr>
          </tbody>
        </table>

        <div class="p-3 bg-slate-100 rounded-lg border border-slate-300 flex items-center justify-between my-4">
          <div>
            <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Remaining Balance</div>
            <div id="receipt-remaining-balance" class="text-lg font-black text-rose-700 mt-0.5">Rs. 0</div>
          </div>
          <div>
            <span id="receipt-status-badge" class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
              ACTIVE ACCOUNT
            </span>
          </div>
        </div>

        <div class="text-[11px] text-slate-600 space-y-1 border-b border-dashed border-slate-300 pb-3">
          <p><span class="font-semibold text-slate-700">Payment Method:</span> <span id="receipt-payment-method">Cash</span></p>
          <p id="receipt-notes">Payment recorded with thanks.</p>
        </div>

        <div class="mt-4 pt-2">
          <p class="text-[11px] text-slate-500 text-center italic">
            Note: Monthly installments must be cleared before the due date. Please retain this computerized receipt.
          </p>

          <div class="flex justify-between items-end mt-12 text-xs">
            <div class="text-center w-36 border-t border-slate-400 pt-1">
              <span class="text-slate-600 text-[10px]">Customer Signature</span>
            </div>
            <div class="text-center w-36 border-t border-slate-400 pt-1">
              <span class="text-slate-600 text-[10px]">Authorized Signature</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>

  <!-- ======================== MODAL 5: BACKUP & DATA MANAGEMENT ======================== -->
  <div id="backup-modal" class="hidden fixed inset-0 z-50 overflow-y-auto modal-backdrop bg-slate-900/50 backdrop-blur-sm flex items-start sm:items-center justify-center p-4" onclick="handleBackdropClick(event, 'backup-modal')">
    <div class="modal-dialog relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden my-auto">
      
      <div class="px-6 py-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
          <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg>
          Data Backup & Management
        </h3>
        <button type="button" onclick="closeModal('backup-modal')" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <div class="p-6 space-y-4 text-xs">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="font-bold text-slate-800 text-sm">Download Backup (JSON)</div>
          <p class="text-slate-500">Save a complete copy of all customers, payments, and ledger history to your computer.</p>
          <button type="button" onclick="exportBackupJSON()" class="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm transition">
            Export JSON Backup File
          </button>
        </div>

        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="font-bold text-slate-800 text-sm">Restore from Backup</div>
          <p class="text-slate-500">Restore your saved customer data from a previously exported JSON backup file.</p>
          <input type="file" id="import-file-input" accept=".json" onchange="importBackupJSON(this)" class="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-200 file:text-slate-700 hover:file:bg-slate-300 cursor-pointer">
        </div>

        <div class="pt-2 flex items-center justify-between border-t border-slate-200">
          <button type="button" onclick="resetToDemoData()" class="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold transition">
            Load Sample Demo Data
          </button>
          <button type="button" onclick="clearAllData()" class="px-3 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-bold transition">
            Clear All Data
          </button>
        </div>
      </div>

    </div>
  </div>

  <!-- Hydrate PHP Data & Load Application Engine -->
  <script>
    window.__PHP_ENABLED__ = true;
    window.__SERVER_TODAY__ = <?= json_encode(date('Y-m-d')) ?>;
    window.__STORAGE_MODE__ = <?= json_encode($storageMode) ?>;
    window.__INITIAL_CUSTOMERS__ = <?= json_encode($initialCustomers, JSON_UNESCAPED_UNICODE) ?>;
  </script>
  <script src="js/app.js?v=7"></script>
</body>
</html>
