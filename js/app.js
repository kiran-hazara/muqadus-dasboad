/**
 * Customer Installment Management Dashboard (Muqadus Dashboard)
 * Core Application Engine & Data Store
 * 100% English Language & Clean Architecture
 */

// Storage Keys
const STORAGE_KEY_CUSTOMERS = 'muqadus_installment_customers_v2';
const STORAGE_KEY_SETTINGS = 'muqadus_installment_settings_v2';

// Standard Demo Customers
const DEMO_CUSTOMERS = [
  {
    id: 'CUST-1001',
    name: 'Muhammad Tariq',
    phone: '0300-1234567',
    cnic: '35201-1234567-1',
    productName: 'Haier Inverter Refrigerator (14 cu.ft)',
    totalPrice: 145000,
    advancePayment: 35000,
    totalInstallments: 11,
    expectedPerInstallment: 10000,
    createdAt: '2026-08-15',
    guarantorName: 'Akram Sheikh (Brother)',
    guarantorPhone: '0321-7654321',
    address: 'Street # 4, Bilal Gunj, Lahore',
    notes: 'Agreed payment date is the 15th of each calendar month.',
    installments: [
      {
        id: 'PAY-1001-1',
        installmentNo: 1,
        amount: 10000,
        date: '2026-09-15',
        dayOfWeek: 'Tuesday',
        receiptNo: 'REC-8841',
        paymentMethod: 'Cash',
        note: 'First installment paid on time',
        remainingAfter: 100000
      },
      {
        id: 'PAY-1001-2',
        installmentNo: 2,
        amount: 10000,
        date: '2026-10-15',
        dayOfWeek: 'Thursday',
        receiptNo: 'REC-9012',
        paymentMethod: 'Cash',
        note: 'Second installment received',
        remainingAfter: 90000
      },
      {
        id: 'PAY-1001-3',
        installmentNo: 3,
        amount: 10000,
        date: '2026-11-15',
        dayOfWeek: 'Sunday',
        receiptNo: 'REC-9245',
        paymentMethod: 'EasyPaisa',
        note: 'Digital transfer via EasyPaisa',
        remainingAfter: 80000
      }
    ]
  },
  {
    id: 'CUST-1002',
    name: 'Usman Ali Khan',
    phone: '0312-9876543',
    cnic: '35202-9876543-3',
    productName: 'Honda CD 70cc (Red 2026)',
    totalPrice: 160000,
    advancePayment: 60000,
    totalInstallments: 10,
    expectedPerInstallment: 10000,
    createdAt: '2026-05-10',
    guarantorName: 'Zubair Khan (Uncle)',
    guarantorPhone: '0333-1122334',
    address: 'Apartment 302, Gulberg III, Lahore',
    notes: 'Registration document released upon 50% clearance.',
    installments: [
      { id: 'PAY-1002-1', installmentNo: 1, amount: 10000, date: '2026-06-10', dayOfWeek: 'Wednesday', receiptNo: 'REC-8001', paymentMethod: 'Cash', note: 'Installment #1', remainingAfter: 90000 },
      { id: 'PAY-1002-2', installmentNo: 2, amount: 10000, date: '2026-07-10', dayOfWeek: 'Friday', receiptNo: 'REC-8205', paymentMethod: 'Bank Transfer', note: 'Online HBL Transfer', remainingAfter: 80000 },
      { id: 'PAY-1002-3', installmentNo: 3, amount: 10000, date: '2026-08-10', dayOfWeek: 'Monday', receiptNo: 'REC-8419', paymentMethod: 'Cash', note: 'Installment #3', remainingAfter: 70000 },
      { id: 'PAY-1002-4', installmentNo: 4, amount: 10000, date: '2026-09-10', dayOfWeek: 'Thursday', receiptNo: 'REC-8730', paymentMethod: 'Cash', note: 'Installment #4', remainingAfter: 60000 },
      { id: 'PAY-1002-5', installmentNo: 5, amount: 10000, date: '2026-10-10', dayOfWeek: 'Saturday', receiptNo: 'REC-8980', paymentMethod: 'Cash', note: 'Half amount cleared', remainingAfter: 50000 },
      { id: 'PAY-1002-6', installmentNo: 6, amount: 10000, date: '2026-11-10', dayOfWeek: 'Tuesday', receiptNo: 'REC-9150', paymentMethod: 'Cash', note: 'Installment #6', remainingAfter: 40000 }
    ]
  },
  {
    id: 'CUST-1003',
    name: 'Hamza Farooq',
    phone: '0345-4567890',
    cnic: '35101-5544332-1',
    productName: 'iPhone 15 Pro Max (256GB Titanium)',
    totalPrice: 280000,
    advancePayment: 80000,
    totalInstallments: 5,
    expectedPerInstallment: 40000,
    createdAt: '2026-06-01',
    guarantorName: 'Farooq Ahmed',
    guarantorPhone: '0301-4455667',
    address: 'DHA Phase 5, Sector C, Lahore',
    notes: 'All 5 scheduled installments completed and paid in full.',
    installments: [
      { id: 'PAY-1003-1', installmentNo: 1, amount: 40000, date: '2026-07-01', dayOfWeek: 'Wednesday', receiptNo: 'REC-8110', paymentMethod: 'Bank Transfer', note: 'Meezan Bank Deposit', remainingAfter: 160000 },
      { id: 'PAY-1003-2', installmentNo: 2, amount: 40000, date: '2026-08-01', dayOfWeek: 'Saturday', receiptNo: 'REC-8340', paymentMethod: 'Bank Transfer', note: 'Meezan Bank Deposit', remainingAfter: 120000 },
      { id: 'PAY-1003-3', installmentNo: 3, amount: 40000, date: '2026-09-01', dayOfWeek: 'Tuesday', receiptNo: 'REC-8600', paymentMethod: 'Bank Transfer', note: 'Meezan Bank Deposit', remainingAfter: 80000 },
      { id: 'PAY-1003-4', installmentNo: 4, amount: 40000, date: '2026-10-01', dayOfWeek: 'Thursday', receiptNo: 'REC-8890', paymentMethod: 'Bank Transfer', note: 'Meezan Bank Deposit', remainingAfter: 40000 },
      { id: 'PAY-1003-5', installmentNo: 5, amount: 40000, date: '2026-11-01', dayOfWeek: 'Sunday', receiptNo: 'REC-9100', paymentMethod: 'Bank Transfer', note: 'Final Installment - Account Fully Cleared', remainingAfter: 0 }
    ]
  }
];

// App State
let customers = [];
let currentFilter = 'all'; // 'all' | 'active' | 'completed'
let searchQuery = '';
let activeViewingCustomer = null;
let activePrintingReceipt = null;

// Days of the Week (100% English)
const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

// ======================== INITIALIZATION ========================
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  setupEventListeners();
  renderDashboard();
  updateLiveDateTime();
  setInterval(updateLiveDateTime, 1000);
});

// Load customers from LocalStorage
function loadData() {
  const savedV2 = localStorage.getItem(STORAGE_KEY_CUSTOMERS);
  const savedV1 = localStorage.getItem('muqadus_installment_customers_v1');
  const saved = savedV2 || savedV1;
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        customers = parsed;
        customers.forEach(cust => {
          if (!Array.isArray(cust.installments)) cust.installments = [];
        });
      } else {
        customers = JSON.parse(JSON.stringify(DEMO_CUSTOMERS));
        saveData();
      }
    } catch (e) {
      console.error('Error parsing stored data, loading default demo:', e);
      customers = JSON.parse(JSON.stringify(DEMO_CUSTOMERS));
      saveData();
    }
  } else {
    // First time visitor: seed demo data
    customers = JSON.parse(JSON.stringify(DEMO_CUSTOMERS));
    saveData();
  }
}

// Save customers to LocalStorage
function saveData() {
  localStorage.setItem(STORAGE_KEY_CUSTOMERS, JSON.stringify(customers));
}

// Format Currency in PKR
function formatPKR(amount) {
  const num = Number(amount) || 0;
  return 'Rs. ' + num.toLocaleString('en-PK');
}

// Day of week calculation helper (English)
function getDayOfWeekName(dateString) {
  if (!dateString) return '';
  const parts = dateString.split('-');
  if (parts.length === 3) {
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const dateObj = new Date(year, month, day);
    return DAYS_OF_WEEK[dateObj.getDay()] || '';
  }
  const d = new Date(dateString);
  return DAYS_OF_WEEK[d.getDay()] || '';
}

// Format Date nicely (e.g., 15 Nov 2026)
function formatDatePretty(dateString) {
  if (!dateString) return '-';
  const parts = dateString.split('-');
  if (parts.length === 3) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const year = parts[0];
    const month = months[parseInt(parts[1], 10) - 1] || parts[1];
    const day = parts[2];
    return `${day} ${month} ${year}`;
  }
  return dateString;
}

// Get customer metrics
function getCustomerMetrics(cust) {
  const total = Number(cust.totalPrice) || 0;
  const advance = Number(cust.advancePayment) || 0;
  const totalPaidInstallments = (cust.installments || []).reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const totalReceived = advance + totalPaidInstallments;
  const remaining = Math.max(0, total - totalReceived);
  const countPaid = (cust.installments || []).length;
  const totalInstallmentsExpected = Number(cust.totalInstallments) || 1;
  const isCompleted = remaining <= 0;
  const status = isCompleted ? 'Completed' : 'Active';

  return {
    totalPrice: total,
    advancePayment: advance,
    totalPaidInstallments,
    totalReceived,
    remainingBalance: remaining,
    installmentsPaidCount: countPaid,
    totalInstallmentsExpected,
    isCompleted,
    status
  };
}

// ======================== DASHBOARD RENDERING ========================
function renderDashboard() {
  renderKPIs();
  renderCustomerTable();
  populateCustomerSelectDropdown();
}

// 1. Render Summary KPI Cards
function renderKPIs() {
  let totalCustomers = customers.length;
  let activeCustomers = 0;
  let completedCustomers = 0;
  let totalExpectedAmount = 0;
  let totalReceivedAmount = 0;
  let totalRemainingBalance = 0;

  customers.forEach(cust => {
    const m = getCustomerMetrics(cust);
    totalExpectedAmount += m.totalPrice;
    totalReceivedAmount += m.totalReceived;
    totalRemainingBalance += m.remainingBalance;
    if (m.isCompleted) {
      completedCustomers++;
    } else {
      activeCustomers++;
    }
  });

  const recoveryRate = totalExpectedAmount > 0 
    ? Math.round((totalReceivedAmount / totalExpectedAmount) * 100) 
    : 0;

  // DOM Updates with safe element checks
  const statTotalEl = document.getElementById('stat-total-customers');
  if (statTotalEl) statTotalEl.textContent = totalCustomers;

  const statActiveEl = document.getElementById('stat-active-customers');
  if (statActiveEl) statActiveEl.textContent = `${activeCustomers} Active • ${completedCustomers} Completed`;
  
  const filterAllCountEl = document.getElementById('filter-all-count');
  if (filterAllCountEl) filterAllCountEl.textContent = totalCustomers;
  
  const statExpectedEl = document.getElementById('stat-expected-amount');
  if (statExpectedEl) statExpectedEl.textContent = formatPKR(totalExpectedAmount);

  const statReceivedEl = document.getElementById('stat-received-amount');
  if (statReceivedEl) statReceivedEl.textContent = formatPKR(totalReceivedAmount);

  const statRemainingEl = document.getElementById('stat-remaining-amount');
  if (statRemainingEl) statRemainingEl.textContent = formatPKR(totalRemainingBalance);
  
  const statRecoveryPercentEl = document.getElementById('stat-recovery-percent');
  if (statRecoveryPercentEl) statRecoveryPercentEl.textContent = `${recoveryRate}% Recovery Rate`;

  const statRecoveryBarEl = document.getElementById('stat-recovery-bar');
  if (statRecoveryBarEl) statRecoveryBarEl.style.width = `${recoveryRate}%`;
}

// 2. Render Customers Table
function renderCustomerTable() {
  const tableBody = document.getElementById('customers-table-body');
  const emptyState = document.getElementById('customers-empty-state');

  // Filter & Search
  let filtered = customers.filter(cust => {
    const m = getCustomerMetrics(cust);
    if (currentFilter === 'active' && m.isCompleted) return false;
    if (currentFilter === 'completed' && !m.isCompleted) return false;

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const name = (cust.name || '').toLowerCase();
      const phone = (cust.phone || '').toLowerCase();
      const cnic = (cust.cnic || '').toLowerCase();
      const prod = (cust.productName || '').toLowerCase();
      const id = (cust.id || '').toLowerCase();
      return name.includes(q) || phone.includes(q) || cnic.includes(q) || prod.includes(q) || id.includes(q);
    }
    return true;
  });

  document.getElementById('total-list-count').textContent = `Showing ${filtered.length} of ${customers.length} Customers`;

  if (filtered.length === 0) {
    tableBody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  let rowsHTML = '';
  filtered.forEach((cust) => {
    const m = getCustomerMetrics(cust);
    const progressPercent = Math.min(100, Math.round((m.totalReceived / m.totalPrice) * 100)) || 0;
    
    // Status Badge
    const statusBadge = m.isCompleted
      ? `<span class="badge-status badge-completed">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
          Completed
        </span>`
      : `<span class="badge-status badge-active">
          <span class="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
          Active
        </span>`;

    // Customer initials
    const initials = cust.name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    rowsHTML += `
      <tr class="hover:bg-slate-50/80 transition-colors">
        <!-- Customer Info -->
        <td class="px-5 py-4 whitespace-nowrap">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
              ${initials || 'C'}
            </div>
            <div>
              <div class="font-bold text-slate-900 flex items-center gap-2">
                ${escapeHTML(cust.name)}
                <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-normal">${cust.id}</span>
              </div>
              <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                <span class="flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  ${escapeHTML(cust.phone)}
                </span>
                ${cust.cnic ? `<span class="text-slate-300">•</span><span class="text-slate-500 text-[11px] font-mono">${escapeHTML(cust.cnic)}</span>` : ''}
              </div>
            </div>
          </div>
        </td>

        <!-- Product / Item -->
        <td class="px-5 py-4">
          <div class="text-sm font-semibold text-slate-800 max-w-[200px] truncate" title="${escapeHTML(cust.productName)}">
            ${escapeHTML(cust.productName)}
          </div>
          <div class="text-xs text-slate-500 mt-0.5">
            Advance: <span class="text-slate-700 font-medium">${formatPKR(cust.advancePayment)}</span>
          </div>
        </td>

        <!-- Total & Paid -->
        <td class="px-5 py-4 whitespace-nowrap">
          <div class="text-sm font-bold text-slate-900">${formatPKR(m.totalPrice)}</div>
          <div class="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            Received: ${formatPKR(m.totalReceived)}
          </div>
        </td>

        <!-- Remaining Balance -->
        <td class="px-5 py-4 whitespace-nowrap">
          <div class="text-base font-extrabold ${m.remainingBalance === 0 ? 'text-emerald-600' : 'text-rose-600'}">
            ${formatPKR(m.remainingBalance)}
          </div>
          <div class="text-[11px] text-slate-500">
            ${m.remainingBalance === 0 ? 'Fully Cleared' : 'Outstanding Due'}
          </div>
        </td>

        <!-- Installments Progress -->
        <td class="px-5 py-4 whitespace-nowrap">
          <div class="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>${m.installmentsPaidCount} of ${m.totalInstallmentsExpected} Paid</span>
            <span class="text-blue-600 font-bold">${progressPercent}%</span>
          </div>
          <div class="w-32 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div class="h-2 rounded-full transition-all duration-500 ${m.isCompleted ? 'bg-emerald-500' : 'bg-blue-600'}" style="width: ${progressPercent}%"></div>
          </div>
        </td>

        <!-- Status -->
        <td class="px-5 py-4 whitespace-nowrap">
          ${statusBadge}
        </td>

        <!-- Actions -->
        <td class="px-5 py-4 whitespace-nowrap text-right">
          <div class="flex items-center justify-end gap-1.5">
            ${!m.isCompleted ? `
              <button onclick="openRecordPaymentModalForCustomer('${cust.id}')" title="Record Installment Payment" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                <span>+ Pay</span>
              </button>
            ` : ''}

            <!-- View Ledger -->
            <button onclick="openCustomerHistoryModal('${cust.id}')" title="View Customer Ledger" class="p-1.5 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </button>

            <!-- Print Receipt -->
            <button onclick="openPrintReceiptModal('${cust.id}')" title="Print Installment Receipt" class="p-1.5 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            </button>

            <!-- Delete -->
            <button onclick="confirmDeleteCustomer('${cust.id}')" title="Delete Customer Account" class="p-1.5 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  });

  tableBody.innerHTML = rowsHTML;
}

// 3. Dropdown population for payment modal
function populateCustomerSelectDropdown(selectedId = null) {
  const select = document.getElementById('payment-customer-select');
  if (!select) return;

  const currentVal = selectedId || select.value;
  select.innerHTML = '<option value="">-- Select Customer --</option>';

  customers.forEach(cust => {
    const m = getCustomerMetrics(cust);
    const option = document.createElement('option');
    option.value = cust.id;
    const statusText = m.isCompleted ? 'Cleared' : `Due: ${formatPKR(m.remainingBalance)}`;
    option.textContent = `${cust.name} (${cust.phone}) - ${cust.productName} [${statusText}]`;
    if (cust.id === currentVal) {
      option.selected = true;
    }
    select.appendChild(option);
  });
}

// ======================== EVENT LISTENERS ========================
function setupEventListeners() {
  updateLiveDateTime();

  // Search input
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCustomerTable();
    });
  }

  // Filter Buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
        b.classList.add('bg-white', 'text-slate-600');
      });
      btn.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-white', 'text-slate-600');
      currentFilter = btn.dataset.filter;
      renderCustomerTable();
    });
  });

  // Add Customer Form - Live calculations for Remaining Balance
  const addTotalPrice = document.getElementById('cust-total-price');
  const addAdvance = document.getElementById('cust-advance');
  const addInstallments = document.getElementById('cust-installments');

  function calculateNewCustomerPreview() {
    const total = parseFloat(addTotalPrice.value) || 0;
    const advance = parseFloat(addAdvance.value) || 0;
    const count = parseInt(addInstallments.value, 10) || 1;

    const remaining = Math.max(0, total - advance);
    const perInstallment = count > 0 ? Math.ceil(remaining / count) : 0;

    document.getElementById('preview-remaining-balance').textContent = formatPKR(remaining);
    document.getElementById('preview-per-installment').textContent = formatPKR(perInstallment);
  }

  if (addTotalPrice && addAdvance && addInstallments) {
    addTotalPrice.addEventListener('input', calculateNewCustomerPreview);
    addAdvance.addEventListener('input', calculateNewCustomerPreview);
    addInstallments.addEventListener('input', calculateNewCustomerPreview);
  }

  // Add Customer Form Submit
  const addCustomerForm = document.getElementById('add-customer-form');
  if (addCustomerForm) {
    addCustomerForm.addEventListener('submit', handleAddCustomerSubmit);
  }

  // Payment Date Change - Automatically Detect Day of Week
  const paymentDateInput = document.getElementById('payment-date');
  if (paymentDateInput) {
    setPaymentDateToToday();
    paymentDateInput.addEventListener('change', updatePaymentDayLabel);
  }

  // Payment Customer Change - Update Info preview
  const paymentCustomerSelect = document.getElementById('payment-customer-select');
  if (paymentCustomerSelect) {
    paymentCustomerSelect.addEventListener('change', handlePaymentCustomerChange);
  }

  // Record Payment Form Submit
  const recordPaymentForm = document.getElementById('record-payment-form');
  if (recordPaymentForm) {
    recordPaymentForm.addEventListener('submit', handleRecordPaymentSubmit);
  }
}

// Update current system date time
function updateLiveDateTime() {
  const timeEl = document.getElementById('live-datetime');
  if (!timeEl) return;
  const now = new Date();
  const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
  timeEl.textContent = now.toLocaleDateString('en-US', options);
}

// Set payment date input to today
function setPaymentDateToToday() {
  const paymentDateInput = document.getElementById('payment-date');
  if (!paymentDateInput) return;
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  paymentDateInput.value = `${year}-${month}-${day}`;
  updatePaymentDayLabel();
}

// Update Day label for payment form (100% English)
function updatePaymentDayLabel() {
  const dateInput = document.getElementById('payment-date');
  const dayBadge = document.getElementById('payment-day-badge');
  if (!dateInput || !dayBadge) return;

  const dayName = getDayOfWeekName(dateInput.value);
  if (dayName) {
    dayBadge.textContent = dayName;
    dayBadge.classList.remove('hidden');
  } else {
    dayBadge.classList.add('hidden');
  }
}

// ======================== MODAL OPEN / CLOSE LOGIC ========================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
  const dialog = modal.querySelector('.modal-dialog');
  if (dialog) {
    dialog.classList.remove('modal-exit', 'modal-exit-active');
    dialog.classList.add('modal-enter', 'modal-enter-active');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}

// Close modal when clicking backdrop
function handleBackdropClick(event, modalId) {
  if (event.target === event.currentTarget) {
    closeModal(modalId);
  }
}

// ======================== ADD CUSTOMER LOGIC ========================
function openAddCustomerModal() {
  const form = document.getElementById('add-customer-form');
  if (form) form.reset();

  document.getElementById('preview-remaining-balance').textContent = 'Rs. 0';
  document.getElementById('preview-per-installment').textContent = 'Rs. 0';

  openModal('add-customer-modal');
  setTimeout(() => {
    document.getElementById('cust-name')?.focus();
  }, 100);
}

function handleAddCustomerSubmit(e) {
  e.preventDefault();

  try {
    const nameEl = document.getElementById('cust-name');
    const phoneEl = document.getElementById('cust-phone');
    const cnicEl = document.getElementById('cust-cnic');
    const productEl = document.getElementById('cust-product');
    const priceEl = document.getElementById('cust-total-price');
    const advanceEl = document.getElementById('cust-advance');
    const installmentsEl = document.getElementById('cust-installments');
    const gNameEl = document.getElementById('cust-guarantor-name');
    const gPhoneEl = document.getElementById('cust-guarantor-phone');
    const addressEl = document.getElementById('cust-address');
    const notesEl = document.getElementById('cust-notes');

    const name = nameEl ? nameEl.value.trim() : '';
    const phone = phoneEl ? phoneEl.value.trim() : '';
    const cnic = cnicEl ? cnicEl.value.trim() : '';
    const productName = productEl ? productEl.value.trim() : '';
    const totalPrice = parseFloat(priceEl ? priceEl.value : 0);
    const advancePayment = parseFloat(advanceEl ? advanceEl.value : 0) || 0;
    const totalInstallments = parseInt(installmentsEl ? installmentsEl.value : 0, 10);
    const guarantorName = gNameEl ? gNameEl.value.trim() : '';
    const guarantorPhone = gPhoneEl ? gPhoneEl.value.trim() : '';
    const address = addressEl ? addressEl.value.trim() : '';
    const notes = notesEl ? notesEl.value.trim() : '';

    if (!name || !phone || !productName || isNaN(totalPrice) || totalPrice <= 0 || isNaN(totalInstallments) || totalInstallments <= 0) {
      showToast('Please fill in all required fields accurately.', 'error');
      return;
    }

    if (advancePayment > totalPrice) {
      showToast('Advance payment cannot exceed the Total Price.', 'error');
      return;
    }

    const remaining = totalPrice - advancePayment;
    const expectedPerInstallment = totalInstallments > 0 ? Math.ceil(remaining / totalInstallments) : 0;

    // Calculate maximum existing numeric ID to guarantee unique ID
    const maxExistingId = customers.reduce((max, c) => {
      const num = parseInt((c.id || '').replace(/\D/g, ''), 10);
      return !isNaN(num) && num > max ? num : max;
    }, 1000);
    const nextIdNum = maxExistingId + 1;

    const newCustomer = {
      id: `CUST-${nextIdNum}`,
      name,
      phone,
      cnic,
      productName,
      totalPrice,
      advancePayment,
      totalInstallments,
      expectedPerInstallment,
      createdAt: new Date().toISOString().split('T')[0],
      guarantorName,
      guarantorPhone,
      address,
      notes,
      installments: []
    };

    customers.unshift(newCustomer);
    saveData();
    renderDashboard();
    closeModal('add-customer-modal');

    showToast(`Customer "${name}" registered successfully!`, 'success');
  } catch (err) {
    console.error('Error adding customer:', err);
    showToast('Failed to add customer: ' + err.message, 'error');
  }
}

// ======================== RECORD PAYMENT LOGIC ========================
function openRecordPaymentModal(customerId = null) {
  const form = document.getElementById('record-payment-form');
  if (form) form.reset();

  setPaymentDateToToday();
  populateCustomerSelectDropdown(customerId);

  const recNoInput = document.getElementById('payment-receipt-no');
  if (recNoInput) {
    const randomRec = 'REC-' + Math.floor(1000 + Math.random() * 9000);
    recNoInput.value = randomRec;
  }

  if (customerId) {
    document.getElementById('payment-customer-select').value = customerId;
  }

  handlePaymentCustomerChange();
  openModal('record-payment-modal');
}

function openRecordPaymentModalForCustomer(customerId) {
  openRecordPaymentModal(customerId);
}

function handlePaymentCustomerChange() {
  const select = document.getElementById('payment-customer-select');
  const previewBox = document.getElementById('payment-customer-preview');
  const amountInput = document.getElementById('payment-amount');

  if (!select || !select.value) {
    if (previewBox) previewBox.classList.add('hidden');
    return;
  }

  const cust = customers.find(c => c.id === select.value);
  if (!cust) {
    if (previewBox) previewBox.classList.add('hidden');
    return;
  }

  const m = getCustomerMetrics(cust);

  previewBox.classList.remove('hidden');
  document.getElementById('paypreview-cust-name').textContent = cust.name;
  document.getElementById('paypreview-product').textContent = cust.productName;
  document.getElementById('paypreview-total').textContent = formatPKR(m.totalPrice);
  document.getElementById('paypreview-paid').textContent = formatPKR(m.totalReceived);
  document.getElementById('paypreview-remaining').textContent = formatPKR(m.remainingBalance);
  document.getElementById('paypreview-progress').textContent = `${m.installmentsPaidCount} of ${m.totalInstallmentsExpected} Installments Paid`;

  if (m.remainingBalance > 0 && !amountInput.value) {
    const suggested = Math.min(cust.expectedPerInstallment || m.remainingBalance, m.remainingBalance);
    amountInput.value = suggested;
  }
}

function handleRecordPaymentSubmit(e) {
  e.preventDefault();

  try {
    const custSelectEl = document.getElementById('payment-customer-select');
    const amountEl = document.getElementById('payment-amount');
    const dateEl = document.getElementById('payment-date');
    const recNoEl = document.getElementById('payment-receipt-no');
    const methodEl = document.getElementById('payment-method');
    const noteEl = document.getElementById('payment-note');

    const customerId = custSelectEl ? custSelectEl.value : '';
    const amount = parseFloat(amountEl ? amountEl.value : 0);
    const date = dateEl ? dateEl.value : '';
    const receiptNo = (recNoEl ? recNoEl.value.trim() : '') || ('REC-' + Math.floor(1000 + Math.random() * 9000));
    const paymentMethod = (methodEl ? methodEl.value : '') || 'Cash';
    const note = noteEl ? noteEl.value.trim() : '';

    if (!customerId) {
      showToast('Please select a customer.', 'error');
      return;
    }

    if (isNaN(amount) || amount <= 0) {
      showToast('Please enter a valid installment payment amount.', 'error');
      return;
    }

    if (!date) {
      showToast('Please select payment date.', 'error');
      return;
    }

    const custIndex = customers.findIndex(c => c.id === customerId);
    if (custIndex === -1) {
      showToast('Customer record not found.', 'error');
      return;
    }

    const cust = customers[custIndex];
    const m = getCustomerMetrics(cust);

    if (m.remainingBalance <= 0) {
      showToast('This customer account is already completed and fully cleared.', 'warning');
      return;
    }

    if (amount > m.remainingBalance) {
      const proceed = confirm(`Notice: The amount entered (${formatPKR(amount)}) exceeds the remaining balance (${formatPKR(m.remainingBalance)}). Do you wish to proceed and mark balance as Rs. 0?`);
      if (!proceed) return;
    }

    const dayName = getDayOfWeekName(date);
    const newInstallmentNo = (cust.installments || []).length + 1;
    const newRemaining = Math.max(0, m.remainingBalance - amount);

    const newPayment = {
      id: `PAY-${cust.id}-${Date.now().toString().slice(-4)}`,
      installmentNo: newInstallmentNo,
      amount: amount,
      date: date,
      dayOfWeek: dayName || 'Monday',
      receiptNo: receiptNo,
      paymentMethod: paymentMethod,
      note: note,
      remainingAfter: newRemaining
    };

    if (!cust.installments) cust.installments = [];
    cust.installments.push(newPayment);

    saveData();
    renderDashboard();
    closeModal('record-payment-modal');

    const isNowCompleted = newRemaining <= 0;
    if (isNowCompleted) {
      showToast(`Account Completed! Customer "${cust.name}" has cleared all dues.`, 'success', 5000);
    } else {
      showToast(`Payment of ${formatPKR(amount)} successfully recorded for ${cust.name}.`, 'success');
    }

    // Open printable receipt preview
    setTimeout(() => {
      openPrintReceiptModal(cust.id, newPayment.id);
    }, 400);
  } catch (err) {
    console.error('Error recording payment:', err);
    showToast('Failed to record payment: ' + err.message, 'error');
  }
}

// ======================== CUSTOMER LEDGER & HISTORY MODAL ========================
function openCustomerHistoryModal(customerId) {
  const cust = customers.find(c => c.id === customerId);
  if (!cust) return;

  activeViewingCustomer = cust;
  const m = getCustomerMetrics(cust);

  document.getElementById('history-cust-name').textContent = cust.name;
  document.getElementById('history-cust-id').textContent = cust.id;
  document.getElementById('history-cust-phone').textContent = cust.phone;
  document.getElementById('history-cust-cnic').textContent = cust.cnic || 'N/A';
  document.getElementById('history-cust-product').textContent = cust.productName;
  document.getElementById('history-total-price').textContent = formatPKR(m.totalPrice);
  document.getElementById('history-advance').textContent = formatPKR(m.advancePayment);
  document.getElementById('history-total-paid').textContent = formatPKR(m.totalReceived);
  document.getElementById('history-remaining').textContent = formatPKR(m.remainingBalance);
  document.getElementById('history-count-badge').textContent = `${m.installmentsPaidCount} of ${m.totalInstallmentsExpected} Installments Paid`;

  const statusEl = document.getElementById('history-status-badge');
  if (m.isCompleted) {
    statusEl.className = 'badge-status badge-completed';
    statusEl.textContent = 'Completed Account';
  } else {
    statusEl.className = 'badge-status badge-active';
    statusEl.textContent = 'Active Account';
  }

  const tbody = document.getElementById('history-table-body');
  const emptyState = document.getElementById('history-empty-state');

  let runningBalance = cust.totalPrice - (cust.advancePayment || 0);

  if (!cust.installments || cust.installments.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    let html = '';

    cust.installments.forEach((inst, idx) => {
      runningBalance = Math.max(0, runningBalance - inst.amount);
      const dayName = inst.dayOfWeek || getDayOfWeekName(inst.date);

      html += `
        <tr class="hover:bg-slate-50 text-sm transition">
          <td class="px-4 py-3 whitespace-nowrap font-bold text-blue-600">
            #${idx + 1}
          </td>
          <td class="px-4 py-3 whitespace-nowrap">
            <div class="font-semibold text-slate-900">${formatDatePretty(inst.date)}</div>
            <div class="text-[11px] text-slate-500 font-medium">${dayName}</div>
          </td>
          <td class="px-4 py-3 whitespace-nowrap">
            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-xs border border-slate-200">
              ${escapeHTML(inst.receiptNo || 'N/A')}
            </span>
            <div class="text-[11px] text-slate-500 mt-0.5">${escapeHTML(inst.paymentMethod || 'Cash')}</div>
          </td>
          <td class="px-4 py-3 whitespace-nowrap font-bold text-emerald-600">
            ${formatPKR(inst.amount)}
          </td>
          <td class="px-4 py-3 whitespace-nowrap font-bold ${runningBalance === 0 ? 'text-emerald-600' : 'text-rose-600'}">
            ${formatPKR(runningBalance)}
          </td>
          <td class="px-4 py-3 text-xs text-slate-500 max-w-[160px] truncate">
            ${escapeHTML(inst.note || '-')}
          </td>
          <td class="px-4 py-3 whitespace-nowrap text-right">
            <div class="flex items-center justify-end gap-2">
              <button onclick="openPrintReceiptModal('${cust.id}', '${inst.id}')" title="Print this receipt" class="p-1 rounded text-blue-600 hover:bg-blue-50">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
              </button>
              <button onclick="deleteInstallmentRecord('${cust.id}', '${inst.id}')" title="Delete record" class="p-1 rounded text-rose-600 hover:bg-rose-50">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  }

  openModal('customer-history-modal');
}

// Delete an individual installment
function deleteInstallmentRecord(customerId, installmentId) {
  if (!confirm('Are you sure you want to delete this payment record? The remaining balance will automatically recalculate.')) {
    return;
  }

  const cust = customers.find(c => c.id === customerId);
  if (!cust) return;

  cust.installments = (cust.installments || []).filter(i => i.id !== installmentId);

  cust.installments.forEach((inst, idx) => {
    inst.installmentNo = idx + 1;
  });

  saveData();
  renderDashboard();
  openCustomerHistoryModal(customerId);
  showToast('Payment record deleted and balance updated.', 'warning');
}

// ======================== PRINT RECEIPT LOGIC ========================
function openPrintReceiptModal(customerId, installmentId = null) {
  const cust = customers.find(c => c.id === customerId);
  if (!cust) return;

  const m = getCustomerMetrics(cust);

  let targetInstallment = null;
  if (installmentId && cust.installments) {
    targetInstallment = cust.installments.find(i => i.id === installmentId);
  }
  if (!targetInstallment && cust.installments && cust.installments.length > 0) {
    targetInstallment = cust.installments[cust.installments.length - 1];
  }

  document.getElementById('receipt-voucher-no').textContent = targetInstallment ? (targetInstallment.receiptNo || 'REC-XXXX') : 'REC-ADVANCE';
  document.getElementById('receipt-date').textContent = targetInstallment ? formatDatePretty(targetInstallment.date) : formatDatePretty(cust.createdAt);
  
  const dayName = targetInstallment ? (targetInstallment.dayOfWeek || getDayOfWeekName(targetInstallment.date)) : getDayOfWeekName(cust.createdAt);
  document.getElementById('receipt-day').textContent = `(${dayName})`;

  document.getElementById('receipt-cust-name').textContent = cust.name;
  document.getElementById('receipt-cust-id').textContent = cust.id;
  document.getElementById('receipt-cust-phone').textContent = cust.phone;
  document.getElementById('receipt-cust-cnic').textContent = cust.cnic || 'N/A';
  document.getElementById('receipt-cust-address').textContent = cust.address || 'Standard Customer';

  document.getElementById('receipt-product-name').textContent = cust.productName;
  document.getElementById('receipt-total-price').textContent = formatPKR(m.totalPrice);
  document.getElementById('receipt-advance').textContent = formatPKR(m.advancePayment);

  if (targetInstallment) {
    document.getElementById('receipt-payment-title').textContent = `Installment #${targetInstallment.installmentNo} Payment`;
    document.getElementById('receipt-amount-paid').textContent = formatPKR(targetInstallment.amount);
    document.getElementById('receipt-payment-method').textContent = targetInstallment.paymentMethod || 'Cash';
    document.getElementById('receipt-installment-count').textContent = `(${targetInstallment.installmentNo} of ${m.totalInstallmentsExpected})`;
    document.getElementById('receipt-remaining-balance').textContent = formatPKR(targetInstallment.remainingAfter !== undefined ? targetInstallment.remainingAfter : m.remainingBalance);
    document.getElementById('receipt-notes').textContent = targetInstallment.note ? `Note: ${targetInstallment.note}` : 'Payment recorded with thanks.';
  } else {
    document.getElementById('receipt-payment-title').textContent = 'Advance Booking Payment';
    document.getElementById('receipt-amount-paid').textContent = formatPKR(m.advancePayment);
    document.getElementById('receipt-payment-method').textContent = 'Booking Deposit';
    document.getElementById('receipt-installment-count').textContent = `(0 of ${m.totalInstallmentsExpected})`;
    document.getElementById('receipt-remaining-balance').textContent = formatPKR(m.remainingBalance);
    document.getElementById('receipt-notes').textContent = 'Advance deposit received at registration.';
  }

  const receiptStatusBadge = document.getElementById('receipt-status-badge');
  if (m.isCompleted) {
    receiptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300';
    receiptStatusBadge.textContent = 'ACCOUNT CLEARED';
  } else {
    receiptStatusBadge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300';
    receiptStatusBadge.textContent = 'ACTIVE ACCOUNT';
  }

  openModal('printable-receipt-modal');
}

function triggerBrowserPrint() {
  window.print();
}

// ======================== DELETE CUSTOMER ========================
function confirmDeleteCustomer(customerId) {
  const cust = customers.find(c => c.id === customerId);
  if (!cust) return;

  if (confirm(`Are you sure you want to delete customer "${cust.name}" (${cust.productName})?\n\nThis will permanently remove all payment ledger history.`)) {
    customers = customers.filter(c => c.id !== customerId);
    saveData();
    renderDashboard();
    showToast(`Customer "${cust.name}" has been deleted.`, 'info');
  }
}

// ======================== EXPORT / IMPORT / RESET ========================
function exportCustomersToCSV() {
  if (customers.length === 0) {
    showToast('No customer data available to export.', 'error');
    return;
  }

  const headers = ['Customer ID', 'Customer Name', 'Phone Number', 'CNIC / ID', 'Product / Item', 'Total Contract Price', 'Advance Deposit', 'Total Received', 'Remaining Balance', 'Paid Installments', 'Total Installments', 'Status', 'Registration Date'];
  
  const rows = customers.map(c => {
    const m = getCustomerMetrics(c);
    return [
      `"${c.id}"`,
      `"${c.name}"`,
      `"${c.phone}"`,
      `"${c.cnic || ''}"`,
      `"${c.productName}"`,
      m.totalPrice,
      m.advancePayment,
      m.totalReceived,
      m.remainingBalance,
      m.installmentsPaidCount,
      m.totalInstallmentsExpected,
      `"${m.status}"`,
      `"${c.createdAt || ''}"`
    ].join(',');
  });

  const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Installment_Customers_Report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Customer report exported to CSV successfully.', 'success');
}

function exportBackupJSON() {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(customers, null, 2));
  const link = document.createElement('a');
  link.setAttribute('href', dataStr);
  link.setAttribute('download', `Muqadus_Installment_Backup_${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('JSON backup file downloaded successfully.', 'success');
}

function importBackupJSON(inputElement) {
  const file = inputElement.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (Array.isArray(imported)) {
        customers = imported;
        saveData();
        renderDashboard();
        showToast('Data restored successfully from backup.', 'success');
      } else {
        showToast('Invalid backup file structure.', 'error');
      }
    } catch (err) {
      showToast('Error reading JSON file.', 'error');
    }
  };
  reader.readAsText(file);
  inputElement.value = '';
}

function resetToDemoData() {
  if (confirm('Load standard demo customers? Any newly added data will be replaced by demo accounts.')) {
    customers = JSON.parse(JSON.stringify(DEMO_CUSTOMERS));
    saveData();
    renderDashboard();
    showToast('Demo data reloaded successfully.', 'info');
  }
}

function clearAllData() {
  if (confirm('CAUTION: Are you sure you want to wipe all customer data from your browser storage?')) {
    customers = [];
    saveData();
    renderDashboard();
    showToast('All customer records cleared.', 'warning');
  }
}

// ======================== TOAST NOTIFICATIONS ========================
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const typeStyles = {
    success: 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/10',
    error: 'bg-rose-600 text-white border-rose-500 shadow-rose-500/10',
    warning: 'bg-amber-600 text-white border-amber-500 shadow-amber-500/10',
    info: 'bg-blue-600 text-white border-blue-500 shadow-blue-500/10'
  };

  const icons = {
    success: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`,
    error: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`,
    warning: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>`,
    info: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
  };

  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-semibold transition-all duration-300 transform translate-y-3 opacity-0 ${typeStyles[type] || typeStyles.info}`;
  toast.innerHTML = `
    ${icons[type] || icons.info}
    <div class="flex-1">${message}</div>
    <button onclick="this.parentElement.remove()" class="text-white/80 hover:text-white ml-2">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
    </button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('translate-y-3', 'opacity-0');
  }, 10);

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-3');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}

// Utility: Prevent XSS
function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
