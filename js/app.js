/**
 * Customer Installment Management Dashboard (Muqadus Dashboard)
 * Core Application Engine & Data Store
 * Supports both PHP/MySQL backend (index.php) and standalone LocalStorage (index.html)
 */

// Storage Keys (for standalone HTML mode & local mirror)
const STORAGE_KEY_CUSTOMERS = 'muqadus_installment_customers_v2';
const IS_PHP_MODE = Boolean(window.__PHP_ENABLED__);

// Standard Demo Customers (used in standalone LocalStorage mode on first visit)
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
let currentMonthFilter = 'all'; // 'all' | 'YYYY-MM'
let currentViewTab = 'customers'; // 'customers' | 'payments'
let searchQuery = '';
let activeViewingCustomer = null;
let selectedChartCustomerId = null;
let pinnedChartCustomerId = null;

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

// Helper: Call PHP API when running under index.php
async function callPhpApi(action, payload = null) {
  const options = payload !== null
    ? {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    : { method: 'GET' };

  const response = await fetch(`api.php?action=${encodeURIComponent(action)}`, options);
  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Server request failed.');
  }
  return result;
}

// Load customers from PHP initial payload or LocalStorage
function loadData() {
  if (IS_PHP_MODE && Array.isArray(window.__INITIAL_CUSTOMERS__)) {
    customers = window.__INITIAL_CUSTOMERS__.map(normalizeCustomer);
    saveLocalMirror();
    return;
  }

  const savedV2 = localStorage.getItem(STORAGE_KEY_CUSTOMERS);
  const savedV1 = localStorage.getItem('muqadus_installment_customers_v1');
  const saved = savedV2 !== null ? savedV2 : savedV1;

  if (saved !== null) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        customers = parsed.map(normalizeCustomer);
        return;
      }
    } catch (e) {
      console.error('Error parsing stored data, loading default demo:', e);
    }
  }

  // First time visitor: seed demo data
  customers = JSON.parse(JSON.stringify(DEMO_CUSTOMERS));
  saveLocalMirror();
}

function getTodayIsoDate() {
  if (typeof window.__SERVER_TODAY__ === 'string' && isValidPaymentDate(window.__SERVER_TODAY__)) {
    return window.__SERVER_TODAY__;
  }
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidPaymentDate(dateStr) {
  if (typeof dateStr !== 'string') return false;
  const match = /^((20\d{2}))-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.exec(dateStr.trim());
  if (!match) return false;
  const y = parseInt(match[1], 10);
  const m = parseInt(match[3], 10);
  const d = parseInt(match[4], 10);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function repairMalformedDate(dateStr) {
  const s = String(dateStr || '').trim();
  if (isValidPaymentDate(s)) return s;
  const match = /^(\d+)-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (match) {
    let y = parseInt(match[1], 10);
    const m = parseInt(match[2], 10);
    const d = parseInt(match[3], 10);
    const fallbackYear = parseInt(getTodayIsoDate().slice(0, 4), 10);
    if (isNaN(y) || y < 2000 || y > 2099) y = fallbackYear;
    const candidate = `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    if (isValidPaymentDate(candidate)) return candidate;
  }
  return getTodayIsoDate();
}

function normalizeCustomer(cust) {
  const insts = Array.isArray(cust.installments)
    ? cust.installments.map(inst => {
        const fixedDate = repairMalformedDate(inst.date);
        return {
          ...inst,
          date: fixedDate,
          dayOfWeek: fixedDate !== inst.date ? getDayOfWeekName(fixedDate) : (inst.dayOfWeek || getDayOfWeekName(fixedDate))
        };
      })
    : [];
  return {
    ...cust,
    createdAt: repairMalformedDate(cust.createdAt),
    totalPrice: Number(cust.totalPrice) || 0,
    advancePayment: Number(cust.advancePayment) || 0,
    totalInstallments: Number(cust.totalInstallments) || 1,
    expectedPerInstallment: Number(cust.expectedPerInstallment) || 0,
    installments: insts
  };
}

function saveLocalMirror() {
  try {
    localStorage.setItem(STORAGE_KEY_CUSTOMERS, JSON.stringify(customers));
  } catch (e) {
    console.warn('LocalStorage unavailable:', e);
  }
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

// Extract Month Key ('YYYY-MM') & Full Month Label ('November 2026')
function getMonthKey(dateString) {
  if (!dateString || dateString.length < 7) return '';
  return dateString.slice(0, 7);
}

function getMonthLabel(dateString) {
  if (!dateString) return '';
  const parts = dateString.split('-');
  if (parts.length >= 2) {
    const fullMonths = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const mIdx = parseInt(parts[1], 10) - 1;
    if (mIdx >= 0 && mIdx < 12) {
      return `${fullMonths[mIdx]} ${parts[0]}`;
    }
  }
  return dateString;
}

function getMonthNameOnly(dateString) {
  if (!dateString) return '';
  const parts = dateString.split('-');
  if (parts.length >= 2) {
    const fullMonths = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const mIdx = parseInt(parts[1], 10) - 1;
    if (mIdx >= 0 && mIdx < 12) {
      return fullMonths[mIdx];
    }
  }
  return '';
}

function getYearOnly(dateString) {
  if (!dateString) return '';
  const parts = dateString.split('-');
  return parts[0] || '';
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
  populateMonthFilterDropdown();
  renderCustomerTable();
  renderPaymentsLogTable();
  populateCustomerSelectDropdown();
}

function populateMonthFilterDropdown() {
  const monthSelect = document.getElementById('month-filter');
  if (!monthSelect) return;

  const prevVal = currentMonthFilter || monthSelect.value || 'all';
  const monthsMap = new Map();

  customers.forEach(cust => {
    (cust.installments || []).forEach(inst => {
      const mKey = getMonthKey(inst.date);
      if (mKey && !monthsMap.has(mKey)) {
        monthsMap.set(mKey, getMonthLabel(inst.date));
      }
    });
  });

  const sortedKeys = Array.from(monthsMap.keys()).sort().reverse();
  monthSelect.innerHTML = '<option value="all">All Months</option>';
  sortedKeys.forEach(mKey => {
    const opt = document.createElement('option');
    opt.value = mKey;
    opt.textContent = monthsMap.get(mKey);
    if (mKey === prevVal) opt.selected = true;
    monthSelect.appendChild(opt);
  });

  if (prevVal !== 'all' && !monthsMap.has(prevVal)) {
    currentMonthFilter = 'all';
    monthSelect.value = 'all';
  }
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
    ? Math.min(100, Math.round((totalReceivedAmount / totalExpectedAmount) * 100))
    : 0;

  const statTotalEl = document.getElementById('stat-total-customers');
  if (statTotalEl) statTotalEl.textContent = totalCustomers;

  const statActiveEl = document.getElementById('stat-active-customers');
  if (statActiveEl) statActiveEl.textContent = `${activeCustomers} Active • ${completedCustomers} Completed`;

  const filterAllCountEl = document.getElementById('filter-all-count');
  if (filterAllCountEl) filterAllCountEl.textContent = totalCustomers;

  const filterActiveCountEl = document.getElementById('filter-active-count');
  if (filterActiveCountEl) filterActiveCountEl.textContent = activeCustomers;

  const filterCompletedCountEl = document.getElementById('filter-completed-count');
  if (filterCompletedCountEl) filterCompletedCountEl.textContent = completedCustomers;

  const directoryTotalBadgeEl = document.getElementById('directory-total-badge');
  if (directoryTotalBadgeEl) directoryTotalBadgeEl.textContent = totalCustomers;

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
  if (!tableBody || !emptyState) return;

  let filtered = customers.filter(cust => {
    const m = getCustomerMetrics(cust);
    if (currentFilter === 'active' && m.isCompleted) return false;
    if (currentFilter === 'completed' && !m.isCompleted) return false;

    const instList = cust.installments || [];
    if (currentMonthFilter !== 'all') {
      const hasMonthPayment = instList.some(inst => getMonthKey(inst.date) === currentMonthFilter);
      if (!hasMonthPayment) return false;
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const name = (cust.name || '').toLowerCase();
      const phone = (cust.phone || '').toLowerCase();
      const cnic = (cust.cnic || '').toLowerCase();
      const prod = (cust.productName || '').toLowerCase();
      const id = (cust.id || '').toLowerCase();
      const paymentDateMatch = instList.some(inst => {
        const dStr = (inst.date || '').toLowerCase();
        const pretty = formatDatePretty(inst.date).toLowerCase();
        const dayStr = (inst.dayOfWeek || getDayOfWeekName(inst.date)).toLowerCase();
        const monthStr = getMonthLabel(inst.date).toLowerCase();
        return dStr.includes(q) || pretty.includes(q) || dayStr.includes(q) || monthStr.includes(q);
      });
      return name.includes(q) || phone.includes(q) || cnic.includes(q) || prod.includes(q) || id.includes(q) || paymentDateMatch;
    }
    return true;
  });

  const countEl = document.getElementById('total-list-count');
  if (countEl && currentViewTab === 'customers') {
    countEl.textContent = `Showing ${filtered.length} of ${customers.length} Customers`;
  }

  if (filtered.length === 0) {
    tableBody.innerHTML = '';
    emptyState.classList.remove('hidden');
    const tfootEl = document.getElementById('customers-table-footer');
    if (tfootEl) tfootEl.classList.add('hidden');
    renderCustomerSearchChart([]);
    return;
  }

  emptyState.classList.add('hidden');

  let rowsHTML = '';
  let sumExpected = 0;
  let sumReceived = 0;
  let sumRemaining = 0;
  let sumPaidInst = 0;
  let sumExpectedInst = 0;

  filtered.forEach((cust) => {
    const m = getCustomerMetrics(cust);
    sumExpected += m.totalPrice;
    sumReceived += m.totalReceived;
    sumRemaining += m.remainingBalance;
    sumPaidInst += m.installmentsPaidCount;
    sumExpectedInst += m.totalInstallmentsExpected;
    const progressPercent = m.totalPrice > 0
      ? Math.min(100, Math.round((m.totalReceived / m.totalPrice) * 100))
      : 0;

    const statusBadge = m.isCompleted
      ? `<span class="badge-status badge-completed">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
          Completed
        </span>`
      : `<span class="badge-status badge-active">
          <span class="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
          Active
        </span>`;

    const initials = (cust.name || 'C')
      .trim()
      .split(/\s+/)
      .map(n => n[0] || '')
      .slice(0, 2)
      .join('')
      .toUpperCase();

    const safeId = escapeHTML(cust.id);
    const instList = cust.installments || [];
    const lastInst = instList.length > 0 ? instList[instList.length - 1] : null;
    const lastDateStr = lastInst ? lastInst.date : cust.createdAt;
    const lastDatePretty = formatDatePretty(lastDateStr);
    const lastDayName = lastInst ? (lastInst.dayOfWeek || getDayOfWeekName(lastDateStr)) : getDayOfWeekName(lastDateStr);
    const lastMonthLabel = getMonthLabel(lastDateStr);

    const lastPaymentCellHTML = lastInst
      ? `<div class="text-xs font-bold text-slate-900">${escapeHTML(lastDatePretty)}</div>
         <div class="flex items-center gap-1 mt-1 flex-wrap">
           <span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">${escapeHTML(lastDayName)}</span>
           <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600">${escapeHTML(lastMonthLabel)}</span>
         </div>`
      : `<div class="text-xs font-medium text-slate-400">No installment yet</div>
         <div class="text-[11px] text-slate-400 mt-0.5">Reg: ${escapeHTML(lastDatePretty)}</div>`;

    rowsHTML += `
      <tr class="hover:bg-slate-50/80 transition-colors">
        <td class="px-5 py-4 whitespace-nowrap">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
              ${escapeHTML(initials || 'C')}
            </div>
            <div>
              <div class="font-bold text-slate-900 flex items-center gap-2">
                ${escapeHTML(cust.name)}
                <span class="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-normal">${safeId}</span>
              </div>
              <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                <span class="flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  ${escapeHTML(cust.phone)}
                </span>
                ${cust.cnic ? `<span class="text-slate-300">&bull;</span><span class="text-slate-500 text-[11px] font-mono">${escapeHTML(cust.cnic)}</span>` : ''}
              </div>
            </div>
          </div>
        </td>

        <td class="px-5 py-4">
          <div class="text-sm font-semibold text-slate-800 max-w-[200px] truncate" title="${escapeHTML(cust.productName)}">
            ${escapeHTML(cust.productName)}
          </div>
          <div class="text-xs text-slate-500 mt-0.5">
            Advance: <span class="text-slate-700 font-medium">${formatPKR(cust.advancePayment)}</span>
          </div>
        </td>

        <td class="px-5 py-4 whitespace-nowrap">
          <div class="text-sm font-bold text-slate-900">${formatPKR(m.totalPrice)}</div>
          <div class="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            Received: ${formatPKR(m.totalReceived)}
          </div>
        </td>

        <td class="px-5 py-4 whitespace-nowrap">
          <div class="text-base font-extrabold ${m.remainingBalance === 0 ? 'text-emerald-600' : 'text-rose-600'}">
            ${formatPKR(m.remainingBalance)}
          </div>
          <div class="text-[11px] text-slate-500">
            ${m.remainingBalance === 0 ? 'Fully Cleared' : 'Outstanding Due'}
          </div>
        </td>

        <td class="px-5 py-4 whitespace-nowrap">
          <div class="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>${m.installmentsPaidCount} of ${m.totalInstallmentsExpected} Paid</span>
            <span class="text-blue-600 font-bold">${progressPercent}%</span>
          </div>
          <div class="w-32 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
            <div class="h-2 rounded-full transition-all duration-500 ${m.isCompleted ? 'bg-emerald-500' : 'bg-blue-600'}" style="width: ${progressPercent}%"></div>
          </div>
        </td>

        <td class="px-5 py-4 whitespace-nowrap">
          ${lastPaymentCellHTML}
        </td>

        <td class="px-5 py-4 whitespace-nowrap">
          ${statusBadge}
        </td>

        <td class="px-5 py-4 whitespace-nowrap text-right">
          <div class="flex items-center justify-end gap-1.5">
            ${!m.isCompleted ? `
              <button onclick="openRecordPaymentModalForCustomer('${safeId}')" title="Record Installment Payment" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                <span>+ Pay</span>
              </button>
            ` : ''}

            <button onclick="openCustomerChart('${safeId}')" title="View Installment Day/Month/Year Chart" class="p-1.5 rounded-lg text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            </button>

            <button onclick="openCustomerHistoryModal('${safeId}')" title="View Customer Ledger" class="p-1.5 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </button>

            <button onclick="openPrintReceiptModal('${safeId}')" title="Print Installment Receipt" class="p-1.5 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            </button>

            <button onclick="confirmDeleteCustomer('${safeId}')" title="Delete Customer Account" class="p-1.5 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  });

  tableBody.innerHTML = rowsHTML;

  // Update Table Summary Footer Totals
  const tfootEl = document.getElementById('customers-table-footer');
  if (tfootEl) {
    tfootEl.classList.remove('hidden');
    const tfootCountEl = document.getElementById('tfoot-customers-count');
    if (tfootCountEl) tfootCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'Customer' : 'Customers'}`;
    const tfootExpEl = document.getElementById('tfoot-total-expected');
    if (tfootExpEl) tfootExpEl.textContent = formatPKR(sumExpected);
    const tfootRecEl = document.getElementById('tfoot-total-received');
    if (tfootRecEl) tfootRecEl.textContent = `Received: ${formatPKR(sumReceived)}`;
    const tfootRemEl = document.getElementById('tfoot-total-remaining');
    if (tfootRemEl) tfootRemEl.textContent = formatPKR(sumRemaining);
    const tfootInstEl = document.getElementById('tfoot-total-installments');
    if (tfootInstEl) tfootInstEl.textContent = `${sumPaidInst} of ${sumExpectedInst} Total Installments Paid`;
  }

  renderCustomerSearchChart(filtered);
}

// ======================== CUSTOMER SEARCH CHART (DAY / MONTH / YEAR) ========================
function openCustomerChart(customerId) {
  pinnedChartCustomerId = customerId;
  selectedChartCustomerId = customerId;
  const cust = customers.find(c => c.id === customerId);
  if (cust) {
    renderCustomerSearchChart([cust]);
    const chartSection = document.getElementById('customer-search-chart-section');
    if (chartSection) {
      chartSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

function selectChartCustomer(customerId) {
  selectedChartCustomerId = customerId;
  if (pinnedChartCustomerId) {
    pinnedChartCustomerId = customerId;
  }
  renderCustomerTable();
}

function closeCustomerChart() {
  pinnedChartCustomerId = null;
  selectedChartCustomerId = null;
  const chartSection = document.getElementById('customer-search-chart-section');
  if (chartSection) chartSection.classList.add('hidden');
}

function renderCustomerSearchChart(matchedCustomers) {
  const section = document.getElementById('customer-search-chart-section');
  if (!section) return;

  const hasSearch = searchQuery.trim() !== '';
  let pool = [];

  if (hasSearch) {
    pool = matchedCustomers;
  } else if (pinnedChartCustomerId) {
    const pinned = customers.find(c => c.id === pinnedChartCustomerId);
    if (pinned) pool = [pinned];
  }

  if (!pool || pool.length === 0) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');

  // Choose active customer from pool
  let activeCust = pool.find(c => c.id === selectedChartCustomerId) || pool[0];
  selectedChartCustomerId = activeCust.id;

  // Render matched customer switcher pills when 2+ customers match search
  const switcher = document.getElementById('chart-customer-switcher');
  const pillsBox = document.getElementById('chart-customer-pills');
  if (switcher && pillsBox) {
    if (pool.length > 1) {
      switcher.classList.remove('hidden');
      pillsBox.innerHTML = pool.map(c => {
        const isSel = c.id === activeCust.id;
        const cls = isSel
          ? 'px-3 py-1 rounded-full font-bold bg-blue-600 text-white shadow-sm transition'
          : 'px-3 py-1 rounded-full font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition';
        return `<button type="button" onclick="selectChartCustomer('${escapeHTML(c.id)}')" class="${cls}">${escapeHTML(c.name)} (${escapeHTML(c.id)})</button>`;
      }).join('');
    } else {
      switcher.classList.add('hidden');
      pillsBox.innerHTML = '';
    }
  }

  const m = getCustomerMetrics(activeCust);
  document.getElementById('chart-cust-name').textContent = activeCust.name;
  document.getElementById('chart-cust-id').textContent = activeCust.id;
  document.getElementById('chart-cust-phone').textContent = activeCust.phone;
  document.getElementById('chart-cust-product').textContent = activeCust.productName;

  const statusEl = document.getElementById('chart-cust-status');
  if (statusEl) {
    statusEl.className = m.isCompleted ? 'badge-status badge-completed' : 'badge-status badge-active';
    statusEl.textContent = m.isCompleted ? 'Completed' : 'Active';
  }

  const payBtn = document.getElementById('chart-add-pay-btn');
  if (payBtn) {
    if (m.isCompleted) {
      payBtn.classList.add('hidden');
    } else {
      payBtn.classList.remove('hidden');
      payBtn.onclick = () => openRecordPaymentModalForCustomer(activeCust.id);
    }
  }

  document.getElementById('chart-total-price').textContent = formatPKR(m.totalPrice);
  document.getElementById('chart-advance').textContent = formatPKR(m.advancePayment);
  document.getElementById('chart-total-paid').textContent = formatPKR(m.totalReceived);
  document.getElementById('chart-remaining').textContent = formatPKR(m.remainingBalance);
  document.getElementById('chart-progress-text').textContent = `${m.installmentsPaidCount} / ${m.totalInstallmentsExpected} Paid`;

  const instList = activeCust.installments || [];
  const barsContainer = document.getElementById('search-chart-bars');
  const tableBody = document.getElementById('search-chart-table-body');
  const emptyBox = document.getElementById('search-chart-empty');

  // Render Visual Bar Chart (Paid Installments + Pending Slots)
  if (barsContainer) {
    const maxAmount = Math.max(
      1,
      Number(activeCust.expectedPerInstallment) || 0,
      ...instList.map(i => Number(i.amount) || 0)
    );
    const totalSlots = Math.max(instList.length, m.totalInstallmentsExpected);
    let barsHTML = '';

    for (let i = 0; i < totalSlots; i++) {
      const inst = instList[i];
      if (inst) {
        const amt = Number(inst.amount) || 0;
        const heightPx = Math.max(28, Math.round((amt / maxAmount) * 110));
        const dayName = inst.dayOfWeek || getDayOfWeekName(inst.date);
        const monthName = getMonthNameOnly(inst.date);
        const yearVal = getYearOnly(inst.date);
        const shortMonth = monthName.slice(0, 3);

        barsHTML += `
          <div class="flex flex-col items-center min-w-[92px] flex-shrink-0 group">
            <div class="text-[11px] font-extrabold text-emerald-700 mb-1.5">${formatPKR(amt)}</div>
            <div class="w-12 rounded-t-xl bg-gradient-to-t from-blue-600 to-blue-400 shadow-sm group-hover:from-blue-700 group-hover:to-blue-500 transition-all flex items-end justify-center pb-1.5 text-[10px] font-bold text-white" style="height: ${heightPx}px">
              #${i + 1}
            </div>
            <div class="w-full pt-2 mt-1 border-t border-slate-200 text-center space-y-0.5">
              <div class="text-[11px] font-bold text-slate-800">${escapeHTML(dayName)}</div>
              <div class="text-[10px] font-semibold text-blue-600">${escapeHTML(shortMonth)} ${escapeHTML(yearVal)}</div>
              <div class="text-[10px] text-slate-400">${escapeHTML(formatDatePretty(inst.date))}</div>
            </div>
          </div>
        `;
      } else {
        const estAmt = Number(activeCust.expectedPerInstallment) || 0;
        barsHTML += `
          <div class="flex flex-col items-center min-w-[84px] flex-shrink-0 opacity-65">
            <div class="text-[10px] font-semibold text-slate-400 mb-1.5">${estAmt > 0 ? formatPKR(estAmt) : 'Pending'}</div>
            <div class="w-12 h-14 rounded-t-xl border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-[10px] font-bold text-slate-400">
              #${i + 1}
            </div>
            <div class="w-full pt-2 mt-1 border-t border-slate-200 text-center space-y-0.5">
              <div class="text-[11px] font-semibold text-slate-400">Pending</div>
              <div class="text-[10px] text-slate-400">Upcoming</div>
            </div>
          </div>
        `;
      }
    }
    barsContainer.innerHTML = barsHTML;
  }

  // Render Exact Day / Month / Year Breakdown Table
  if (tableBody && emptyBox) {
    if (instList.length === 0) {
      tableBody.innerHTML = '';
      emptyBox.classList.remove('hidden');
    } else {
      emptyBox.classList.add('hidden');
      let running = Math.max(0, m.totalPrice - m.advancePayment);
      let tHTML = '';
      instList.forEach((inst, idx) => {
        const amt = Number(inst.amount) || 0;
        running = Math.max(0, running - amt);
        const dayName = inst.dayOfWeek || getDayOfWeekName(inst.date);
        const monthName = getMonthNameOnly(inst.date);
        const yearVal = getYearOnly(inst.date);

        tHTML += `
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-5 py-3 font-bold text-blue-600">Installment #${idx + 1}</td>
            <td class="px-5 py-3">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">${escapeHTML(dayName)}</span>
            </td>
            <td class="px-5 py-3 font-semibold text-slate-800">${escapeHTML(monthName)}</td>
            <td class="px-5 py-3 font-mono font-bold text-slate-700">${escapeHTML(yearVal)}</td>
            <td class="px-5 py-3 font-medium text-slate-700">${escapeHTML(formatDatePretty(inst.date))}</td>
            <td class="px-5 py-3 font-extrabold text-emerald-600">${formatPKR(amt)}</td>
            <td class="px-5 py-3 font-bold ${running === 0 ? 'text-emerald-600' : 'text-rose-600'}">${formatPKR(running)}</td>
            <td class="px-5 py-3 text-slate-600">
              <span class="font-semibold">${escapeHTML(inst.paymentMethod || 'Cash')}</span>
              <span class="text-slate-400 mx-1">&bull;</span>
              <span class="font-mono text-[11px]">${escapeHTML(inst.receiptNo || 'N/A')}</span>
            </td>
          </tr>
        `;
      });
      tableBody.innerHTML = tHTML;
    }
  }
}

function jumpToCustomerDirectory(filterType = 'all') {
  switchDirectoryView('customers');
  const targetBtn = document.querySelector(`.filter-btn[data-filter="${filterType}"]`);
  if (targetBtn) targetBtn.click();
  const section = document.getElementById('customer-table-section');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function switchDirectoryView(view) {
  currentViewTab = view === 'payments' ? 'payments' : 'customers';
  const custContainer = document.getElementById('customers-table-container');
  const custEmpty = document.getElementById('customers-empty-state');
  const payContainer = document.getElementById('payments-log-container');
  const tabCust = document.getElementById('view-tab-customers');
  const tabPay = document.getElementById('view-tab-payments');

  if (currentViewTab === 'payments') {
    if (custContainer) custContainer.classList.add('hidden');
    if (custEmpty) custEmpty.classList.add('hidden');
    if (payContainer) payContainer.classList.remove('hidden');

    if (tabPay) {
      tabPay.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-sm transition';
    }
    if (tabCust) {
      tabCust.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition';
    }
    renderPaymentsLogTable();
  } else {
    if (payContainer) payContainer.classList.add('hidden');
    if (custContainer) custContainer.classList.remove('hidden');

    if (tabCust) {
      tabCust.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-sm transition';
    }
    if (tabPay) {
      tabPay.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition';
    }
    renderCustomerTable();
  }
}

function renderPaymentsLogTable() {
  const tbody = document.getElementById('payments-log-body');
  const emptyState = document.getElementById('payments-empty-state');
  const footer = document.getElementById('payments-log-footer');
  const badgeEl = document.getElementById('payments-log-badge');

  let allPayments = [];
  customers.forEach(cust => {
    const m = getCustomerMetrics(cust);
    (cust.installments || []).forEach((inst, idx) => {
      allPayments.push({
        customer: cust,
        metrics: m,
        inst,
        instNumber: inst.installmentNo || (idx + 1)
      });
    });
  });

  if (badgeEl) badgeEl.textContent = allPayments.length;
  if (!tbody || !emptyState) return;

  // Sort newest payment date first
  allPayments.sort((a, b) => {
    const da = a.inst.date || '';
    const db = b.inst.date || '';
    if (db !== da) return db.localeCompare(da);
    return (b.instNumber || 0) - (a.instNumber || 0);
  });

  const filtered = allPayments.filter(entry => {
    const { customer: cust, metrics: m, inst } = entry;
    if (currentFilter === 'active' && m.isCompleted) return false;
    if (currentFilter === 'completed' && !m.isCompleted) return false;
    if (currentMonthFilter !== 'all' && getMonthKey(inst.date) !== currentMonthFilter) return false;

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const dayStr = (inst.dayOfWeek || getDayOfWeekName(inst.date)).toLowerCase();
      const monthStr = getMonthLabel(inst.date).toLowerCase();
      const pretty = formatDatePretty(inst.date).toLowerCase();
      return (
        (cust.name || '').toLowerCase().includes(q) ||
        (cust.phone || '').toLowerCase().includes(q) ||
        (cust.productName || '').toLowerCase().includes(q) ||
        (cust.id || '').toLowerCase().includes(q) ||
        (inst.receiptNo || '').toLowerCase().includes(q) ||
        (inst.date || '').toLowerCase().includes(q) ||
        pretty.includes(q) ||
        dayStr.includes(q) ||
        monthStr.includes(q)
      );
    }
    return true;
  });

  const countEl = document.getElementById('total-list-count');
  if (countEl && currentViewTab === 'payments') {
    countEl.textContent = `Showing ${filtered.length} of ${allPayments.length} Installments`;
  }

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    if (footer) footer.classList.add('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  let html = '';
  let totalAmount = 0;

  filtered.forEach(entry => {
    const { customer: cust, metrics: m, inst, instNumber } = entry;
    const amt = Number(inst.amount) || 0;
    totalAmount += amt;
    const dayName = inst.dayOfWeek || getDayOfWeekName(inst.date);
    const monthLabel = getMonthLabel(inst.date);
    const safeCid = escapeHTML(cust.id);
    const safePid = escapeHTML(inst.id);

    html += `
      <tr class="hover:bg-slate-50/80 transition-colors">
        <td class="px-5 py-3.5 whitespace-nowrap">
          <span class="font-bold text-blue-600">#${instNumber}</span>
          <span class="text-xs text-slate-400">of ${m.totalInstallmentsExpected}</span>
        </td>
        <td class="px-5 py-3.5">
          <div class="font-bold text-slate-900">${escapeHTML(cust.name)} <span class="text-[11px] font-mono text-slate-500 font-normal">(${safeCid})</span></div>
          <div class="text-xs text-slate-500 truncate max-w-[220px]">${escapeHTML(cust.productName)}</div>
        </td>
        <td class="px-5 py-3.5 whitespace-nowrap font-semibold text-slate-900">
          ${formatDatePretty(inst.date)}
        </td>
        <td class="px-5 py-3.5 whitespace-nowrap">
          <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            ${escapeHTML(dayName)}
          </span>
        </td>
        <td class="px-5 py-3.5 whitespace-nowrap">
          <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            ${escapeHTML(monthLabel)}
          </span>
        </td>
        <td class="px-5 py-3.5 whitespace-nowrap font-extrabold text-emerald-600">
          ${formatPKR(amt)}
        </td>
        <td class="px-5 py-3.5 whitespace-nowrap">
          <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-xs border border-slate-200">${escapeHTML(inst.receiptNo || 'N/A')}</span>
          <div class="text-[11px] text-slate-500 mt-0.5">${escapeHTML(inst.paymentMethod || 'Cash')}</div>
        </td>
        <td class="px-5 py-3.5 whitespace-nowrap text-right">
          <div class="flex items-center justify-end gap-1.5">
            <button onclick="openCustomerHistoryModal('${safeCid}')" title="View Customer Ledger" class="p-1.5 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </button>
            <button onclick="openPrintReceiptModal('${safeCid}', '${safePid}')" title="Print Receipt" class="p-1.5 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
  if (footer) {
    footer.classList.remove('hidden');
    const tCount = document.getElementById('payments-tfoot-count');
    const tAmt = document.getElementById('payments-tfoot-amount');
    if (tCount) tCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'Installment' : 'Installments'}`;
    if (tAmt) tAmt.textContent = formatPKR(totalAmount);
  }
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

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCustomerTable();
      renderPaymentsLogTable();
    });
  }

  const monthFilterSelect = document.getElementById('month-filter');
  if (monthFilterSelect) {
    monthFilterSelect.addEventListener('change', (e) => {
      currentMonthFilter = e.target.value || 'all';
      renderCustomerTable();
      renderPaymentsLogTable();
    });
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
        b.classList.add('text-slate-600', 'hover:text-slate-900');
      });
      btn.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
      btn.classList.remove('text-slate-600', 'hover:text-slate-900');
      currentFilter = btn.dataset.filter;
      renderCustomerTable();
      renderPaymentsLogTable();
    });
  });

  const addTotalPrice = document.getElementById('cust-total-price');
  const addAdvance = document.getElementById('cust-advance');
  const addInstallments = document.getElementById('cust-installments');

  function calculateNewCustomerPreview() {
    const total = parseFloat(addTotalPrice.value) || 0;
    const advance = parseFloat(addAdvance.value) || 0;
    const count = parseInt(addInstallments.value, 10) || 1;

    const remaining = Math.max(0, total - advance);
    const perInstallment = count > 0 ? Math.ceil(remaining / count) : 0;

    const remEl = document.getElementById('preview-remaining-balance');
    const perEl = document.getElementById('preview-per-installment');
    if (remEl) remEl.textContent = formatPKR(remaining);
    if (perEl) perEl.textContent = formatPKR(perInstallment);
  }

  if (addTotalPrice && addAdvance && addInstallments) {
    addTotalPrice.addEventListener('input', calculateNewCustomerPreview);
    addAdvance.addEventListener('input', calculateNewCustomerPreview);
    addInstallments.addEventListener('input', calculateNewCustomerPreview);
  }

  const addCustomerForm = document.getElementById('add-customer-form');
  if (addCustomerForm) {
    addCustomerForm.addEventListener('submit', handleAddCustomerSubmit);
  }

  const paymentDateInput = document.getElementById('payment-date');
  if (paymentDateInput) {
    setPaymentDateToToday();
    paymentDateInput.addEventListener('change', updatePaymentDayLabel);
  }

  const paymentCustomerSelect = document.getElementById('payment-customer-select');
  if (paymentCustomerSelect) {
    paymentCustomerSelect.addEventListener('change', handlePaymentCustomerChange);
  }

  const recordPaymentForm = document.getElementById('record-payment-form');
  if (recordPaymentForm) {
    recordPaymentForm.addEventListener('submit', handleRecordPaymentSubmit);
  }
}

function updateLiveDateTime() {
  const timeEl = document.getElementById('live-datetime');
  if (!timeEl) return;
  const now = new Date();
  const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
  timeEl.textContent = now.toLocaleDateString('en-US', options);
}

function setPaymentDateToToday() {
  const paymentDateInput = document.getElementById('payment-date');
  if (!paymentDateInput) return;
  paymentDateInput.value = getTodayIsoDate();
  updatePaymentDayLabel();
}

function updatePaymentDayLabel() {
  const dateInput = document.getElementById('payment-date');
  const dayBadge = document.getElementById('payment-day-badge');
  if (!dateInput || !dayBadge) return;

  if (!dateInput.value) {
    dayBadge.classList.add('hidden');
    return;
  }

  if (!isValidPaymentDate(dateInput.value)) {
    dayBadge.textContent = 'Invalid Year (Use 4-digit Year)';
    dayBadge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700 border border-rose-200';
    return;
  }

  const dayName = getDayOfWeekName(dateInput.value);
  if (dayName) {
    dayBadge.textContent = dayName;
    dayBadge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200';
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

function handleBackdropClick(event, modalId) {
  if (event.target === event.currentTarget) {
    closeModal(modalId);
  }
}

// ======================== ADD CUSTOMER LOGIC ========================
function openAddCustomerModal() {
  const form = document.getElementById('add-customer-form');
  if (form) form.reset();

  const remEl = document.getElementById('preview-remaining-balance');
  const perEl = document.getElementById('preview-per-installment');
  if (remEl) remEl.textContent = 'Rs. 0';
  if (perEl) perEl.textContent = 'Rs. 0';

  openModal('add-customer-modal');
  setTimeout(() => {
    document.getElementById('cust-name')?.focus();
  }, 100);
}

async function handleAddCustomerSubmit(e) {
  e.preventDefault();

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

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

    if (advancePayment < 0 || advancePayment > totalPrice) {
      showToast('Advance payment must be between 0 and the Total Price.', 'error');
      return;
    }

    const remaining = totalPrice - advancePayment;
    const expectedPerInstallment = totalInstallments > 0 ? Math.ceil(remaining / totalInstallments) : 0;
    const createdAt = new Date().toISOString().split('T')[0];

    if (IS_PHP_MODE) {
      const res = await callPhpApi('add_customer', {
        name,
        phone,
        cnic,
        productName,
        totalPrice,
        advancePayment,
        totalInstallments,
        guarantorName,
        guarantorPhone,
        address,
        notes,
        createdAt
      });
      customers = (res.customers || []).map(normalizeCustomer);
    } else {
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
        createdAt,
        guarantorName,
        guarantorPhone,
        address,
        notes,
        installments: []
      };
      customers.unshift(newCustomer);
    }

    saveLocalMirror();
    renderDashboard();
    closeModal('add-customer-modal');
    showToast(`Customer "${name}" registered successfully!`, 'success');
  } catch (err) {
    console.error('Error adding customer:', err);
    showToast('Failed to add customer: ' + err.message, 'error');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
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
    const sel = document.getElementById('payment-customer-select');
    if (sel) sel.value = customerId;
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

  if (previewBox) previewBox.classList.remove('hidden');
  document.getElementById('paypreview-cust-name').textContent = cust.name;
  document.getElementById('paypreview-product').textContent = cust.productName;
  document.getElementById('paypreview-total').textContent = formatPKR(m.totalPrice);
  document.getElementById('paypreview-paid').textContent = formatPKR(m.totalReceived);
  document.getElementById('paypreview-remaining').textContent = formatPKR(m.remainingBalance);
  document.getElementById('paypreview-progress').textContent = `${m.installmentsPaidCount} of ${m.totalInstallmentsExpected} Installments Paid`;

  if (amountInput && m.remainingBalance > 0 && !amountInput.value) {
    const suggested = Math.min(cust.expectedPerInstallment || m.remainingBalance, m.remainingBalance);
    amountInput.value = suggested;
  }
}

async function handleRecordPaymentSubmit(e) {
  e.preventDefault();

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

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

    if (!date || !isValidPaymentDate(date)) {
      showToast('Please select a valid payment date with a 4-digit year (e.g. 2026-12-08).', 'error');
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
    const newRemaining = Math.max(0, m.remainingBalance - amount);
    let recordedPaymentId = '';

    if (IS_PHP_MODE) {
      const res = await callPhpApi('add_payment', {
        customerId,
        amount,
        date,
        receiptNo,
        paymentMethod,
        note
      });
      customers = (res.customers || []).map(normalizeCustomer);
      recordedPaymentId = res.paymentId || '';
    } else {
      const newInstallmentNo = (cust.installments || []).length + 1;
      recordedPaymentId = `PAY-${cust.id}-${Date.now().toString().slice(-4)}`;
      const newPayment = {
        id: recordedPaymentId,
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
    }

    saveLocalMirror();
    renderDashboard();
    closeModal('record-payment-modal');

    const isNowCompleted = newRemaining <= 0;
    if (isNowCompleted) {
      showToast(`Account Completed! Customer "${cust.name}" has cleared all dues.`, 'success', 5000);
    } else {
      showToast(`Payment of ${formatPKR(amount)} successfully recorded for ${cust.name}.`, 'success');
    }

    setTimeout(() => {
      openPrintReceiptModal(cust.id, recordedPaymentId);
    }, 350);
  } catch (err) {
    console.error('Error recording payment:', err);
    showToast('Failed to record payment: ' + err.message, 'error');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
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

  const extraBox = document.getElementById('history-extra-info');
  if (extraBox) {
    const guarantorText = [cust.guarantorName, cust.guarantorPhone].filter(Boolean).join(' • ') || 'N/A';
    const addressText = cust.address || 'N/A';
    const notesText = cust.notes || 'N/A';
    if (cust.guarantorName || cust.guarantorPhone || cust.address || cust.notes) {
      extraBox.classList.remove('hidden');
      document.getElementById('history-guarantor').textContent = guarantorText;
      document.getElementById('history-address').textContent = addressText;
      document.getElementById('history-notes').textContent = notesText;
    } else {
      extraBox.classList.add('hidden');
    }
  }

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

  let runningBalance = Math.max(0, cust.totalPrice - (cust.advancePayment || 0));

  if (!cust.installments || cust.installments.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
    let html = '';

    cust.installments.forEach((inst, idx) => {
      runningBalance = Math.max(0, runningBalance - (Number(inst.amount) || 0));
      const dayName = inst.dayOfWeek || getDayOfWeekName(inst.date);
      const monthLabel = getMonthLabel(inst.date);
      const safeCid = escapeHTML(cust.id);
      const safePid = escapeHTML(inst.id);

      html += `
        <tr class="hover:bg-slate-50 text-sm transition">
          <td class="px-4 py-3 whitespace-nowrap font-bold text-blue-600">
            #${idx + 1}
          </td>
          <td class="px-4 py-3 whitespace-nowrap">
            <div class="font-semibold text-slate-900">${formatDatePretty(inst.date)}</div>
            <div class="flex items-center gap-1 mt-1">
              <span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">${escapeHTML(dayName)}</span>
              <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600">${escapeHTML(monthLabel)}</span>
            </div>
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
              <button onclick="openPrintReceiptModal('${safeCid}', '${safePid}')" title="Print this receipt" class="p-1 rounded text-blue-600 hover:bg-blue-50">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
              </button>
              <button onclick="deleteInstallmentRecord('${safeCid}', '${safePid}')" title="Delete record" class="p-1 rounded text-rose-600 hover:bg-rose-50">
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

async function deleteInstallmentRecord(customerId, installmentId) {
  if (!confirm('Are you sure you want to delete this payment record? The remaining balance will automatically recalculate.')) {
    return;
  }

  try {
    if (IS_PHP_MODE) {
      const res = await callPhpApi('delete_payment', {
        customerId,
        paymentId: installmentId
      });
      customers = (res.customers || []).map(normalizeCustomer);
    } else {
      const cust = customers.find(c => c.id === customerId);
      if (!cust) return;

      cust.installments = (cust.installments || []).filter(i => i.id !== installmentId);
      let running = Math.max(0, (Number(cust.totalPrice) || 0) - (Number(cust.advancePayment) || 0));
      cust.installments.forEach((inst, idx) => {
        running = Math.max(0, running - (Number(inst.amount) || 0));
        inst.installmentNo = idx + 1;
        inst.remainingAfter = running;
      });
    }

    saveLocalMirror();
    renderDashboard();
    openCustomerHistoryModal(customerId);
    showToast('Payment record deleted and balance updated.', 'warning');
  } catch (err) {
    console.error('Error deleting installment:', err);
    showToast('Failed to delete payment record: ' + err.message, 'error');
  }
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
async function confirmDeleteCustomer(customerId) {
  const cust = customers.find(c => c.id === customerId);
  if (!cust) return;

  if (!confirm(`Are you sure you want to delete customer "${cust.name}" (${cust.productName})?\n\nThis will permanently remove all payment ledger history.`)) {
    return;
  }

  try {
    if (IS_PHP_MODE) {
      const res = await callPhpApi('delete_customer', { customerId });
      customers = (res.customers || []).map(normalizeCustomer);
    } else {
      customers = customers.filter(c => c.id !== customerId);
    }

    saveLocalMirror();
    renderDashboard();
    showToast(`Customer "${cust.name}" has been deleted.`, 'info');
  } catch (err) {
    console.error('Error deleting customer:', err);
    showToast('Failed to delete customer: ' + err.message, 'error');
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
      `"${(c.name || '').replace(/"/g, '""')}"`,
      `"${(c.phone || '').replace(/"/g, '""')}"`,
      `"${(c.cnic || '').replace(/"/g, '""')}"`,
      `"${(c.productName || '').replace(/"/g, '""')}"`,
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
  reader.onload = async function (e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (!Array.isArray(imported)) {
        showToast('Invalid backup file structure.', 'error');
        return;
      }

      if (IS_PHP_MODE) {
        const res = await callPhpApi('import_backup', { customers: imported });
        customers = (res.customers || []).map(normalizeCustomer);
      } else {
        customers = imported.map(normalizeCustomer);
      }

      saveLocalMirror();
      renderDashboard();
      closeModal('backup-modal');
      showToast('Data restored successfully from backup.', 'success');
    } catch (err) {
      console.error('Import error:', err);
      showToast('Error restoring backup file: ' + err.message, 'error');
    }
  };
  reader.readAsText(file);
  inputElement.value = '';
}

async function resetToDemoData() {
  if (!confirm('Load standard demo customers? Any newly added data will be replaced by demo accounts.')) {
    return;
  }

  try {
    if (IS_PHP_MODE) {
      const res = await callPhpApi('reset_demo', {});
      customers = (res.customers || []).map(normalizeCustomer);
    } else {
      customers = JSON.parse(JSON.stringify(DEMO_CUSTOMERS));
    }
    saveLocalMirror();
    renderDashboard();
    closeModal('backup-modal');
    showToast('Demo data reloaded successfully.', 'info');
  } catch (err) {
    console.error('Reset demo error:', err);
    showToast('Failed to reload demo data: ' + err.message, 'error');
  }
}

async function clearAllData() {
  if (!confirm('CAUTION: Are you sure you want to wipe all customer data?')) {
    return;
  }

  try {
    if (IS_PHP_MODE) {
      await callPhpApi('clear_all', {});
    }
    customers = [];
    saveLocalMirror();
    renderDashboard();
    closeModal('backup-modal');
    showToast('All customer records cleared.', 'warning');
  } catch (err) {
    console.error('Clear data error:', err);
    showToast('Failed to clear data: ' + err.message, 'error');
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
    <div class="flex-1">${escapeHTML(message)}</div>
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
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
