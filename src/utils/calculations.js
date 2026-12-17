export function getYearFromDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return '';
  return dateStr.slice(0, 4);
}

export function getAvailableYears(entries = [], templeEntries = []) {
  const years = new Set();
  for (const e of entries) {
    const y = getYearFromDate(e.date);
    if (y) years.add(y);
  }
  for (const e of templeEntries) {
    const y = getYearFromDate(e.date);
    if (y) years.add(y);
  }
  return Array.from(years).sort((a, b) => Number(b) - Number(a));
}

/**
 * Computes village opening, income, expense and closing balance.
 * If yearFilter is 'all' or empty, sums all entries over baseOpeningBalance.
 * For a specific calendar year, opening balance = baseOpeningBalance + net of all earlier years.
 */
export function calculateVillageSummary(entries = [], baseOpeningBalance = 0, yearFilter = 'all') {
  const base = Number(baseOpeningBalance) || 0;

  if (!yearFilter || yearFilter === 'all') {
    let totalIncome = 0;
    let totalExpense = 0;
    for (const e of entries) {
      const amt = Number(e.amount) || 0;
      if (e.type === 'income') totalIncome += amt;
      else if (e.type === 'expense') totalExpense += amt;
    }
    return {
      openingBalance: base,
      totalIncome,
      totalExpense,
      closingBalance: base + totalIncome - totalExpense,
    };
  }

  const targetYear = Number(yearFilter);
  let priorNet = 0;
  let totalIncome = 0;
  let totalExpense = 0;

  for (const e of entries) {
    const y = Number(getYearFromDate(e.date));
    const amt = Number(e.amount) || 0;
    if (!y) continue;
    if (y < targetYear) {
      priorNet += e.type === 'income' ? amt : -amt;
    } else if (y === targetYear) {
      if (e.type === 'income') totalIncome += amt;
      else if (e.type === 'expense') totalExpense += amt;
    }
  }

  const openingBalance = base + priorNet;
  return {
    openingBalance,
    totalIncome,
    totalExpense,
    closingBalance: openingBalance + totalIncome - totalExpense,
  };
}

export function calculateYearlyBreakdown(entries = [], baseOpeningBalance = 0) {
  const yearsSet = new Set();
  for (const e of entries) {
    const y = getYearFromDate(e.date);
    if (y) yearsSet.add(y);
  }
  const yearsAsc = Array.from(yearsSet).sort((a, b) => Number(a) - Number(b));

  let runningBalance = Number(baseOpeningBalance) || 0;
  return yearsAsc.map((year) => {
    let totalIncome = 0;
    let totalExpense = 0;
    for (const e of entries) {
      if (getYearFromDate(e.date) === year) {
        const amt = Number(e.amount) || 0;
        if (e.type === 'income') totalIncome += amt;
        else if (e.type === 'expense') totalExpense += amt;
      }
    }
    const openingBalance = runningBalance;
    const closingBalance = openingBalance + totalIncome - totalExpense;
    runningBalance = closingBalance;
    return {
      year,
      openingBalance,
      totalIncome,
      totalExpense,
      closingBalance,
    };
  });
}

export function calculateExpenseByCategory(entries = [], yearFilter = 'all') {
  const map = {};
  let grandTotal = 0;

  for (const e of entries) {
    if (e.type !== 'expense') continue;
    if (yearFilter && yearFilter !== 'all' && getYearFromDate(e.date) !== String(yearFilter)) {
      continue;
    }
    const amt = Number(e.amount) || 0;
    const cat = e.category || 'Other Expenses';
    map[cat] = (map[cat] || 0) + amt;
    grandTotal += amt;
  }

  return Object.entries(map)
    .map(([category, total]) => ({
      category,
      total,
      percent: grandTotal > 0 ? Math.round((total / grandTotal) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total);
}

export function calculateLeasePending(lease) {
  const total = Number(lease?.leaseAmount) || 0;
  const paid = Math.min(total, Math.max(0, Number(lease?.paidAmount) || 0));
  return Math.max(0, total - paid);
}

export function isLeaseActive(lease, todayStr) {
  if (!lease?.endDate) return true;
  return lease.endDate >= todayStr;
}

/**
 * Separates temple's own accounts (festivalId === null) from its festivals (festivalId !== null)
 * so nothing is counted twice. Never mixed with village balance.
 */
export function calculateTempleSummary(templeEntries = [], templeId, yearFilter = 'all') {
  let templeIncome = 0;
  let templeExpense = 0;
  let festivalIncome = 0;
  let festivalExpense = 0;

  for (const e of templeEntries) {
    if (e.templeId !== templeId) continue;
    if (yearFilter && yearFilter !== 'all' && getYearFromDate(e.date) !== String(yearFilter)) {
      continue;
    }
    const amt = Number(e.amount) || 0;
    if (!e.festivalId) {
      if (e.type === 'income') templeIncome += amt;
      else templeExpense += amt;
    } else {
      if (e.type === 'income') festivalIncome += amt;
      else festivalExpense += amt;
    }
  }

  return {
    templeIncome,
    templeExpense,
    templeBalance: templeIncome - templeExpense,
    festivalIncome,
    festivalExpense,
    festivalBalance: festivalIncome - festivalExpense,
  };
}

export function calculateFestivalSummary(templeEntries = [], festivalId, yearFilter = 'all') {
  let totalIncome = 0;
  let totalExpense = 0;

  for (const e of templeEntries) {
    if (e.festivalId !== festivalId) continue;
    if (yearFilter && yearFilter !== 'all' && getYearFromDate(e.date) !== String(yearFilter)) {
      continue;
    }
    const amt = Number(e.amount) || 0;
    if (e.type === 'income') totalIncome += amt;
    else totalExpense += amt;
  }

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}
