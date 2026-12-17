import { useMemo, useState } from 'react';
import { Printer, FileDown, Info } from 'lucide-react';
import { useData } from '../context/DataContext';
import {
  getAvailableYears,
  calculateVillageSummary,
  calculateYearlyBreakdown,
  calculateExpenseByCategory,
  calculateTempleSummary,
  calculateFestivalSummary,
  getYearFromDate,
} from '../utils/calculations';
import { formatDate, formatMoney, getTodayISO } from '../utils/format';
import BarList from '../components/BarList';
import Bi from '../components/Bi';

export default function ReportsPage() {
  const { data } = useData();
  const [selectedYear, setSelectedYear] = useState('all');
  const [pdfHint, setPdfHint] = useState(false);

  const years = useMemo(
    () => getAvailableYears(data.entries, data.templeEntries),
    [data.entries, data.templeEntries]
  );

  const summary = useMemo(
    () =>
      calculateVillageSummary(
        data.entries,
        data.villageInfo.openingBalance,
        selectedYear
      ),
    [data.entries, data.villageInfo.openingBalance, selectedYear]
  );

  const yearlyRows = useMemo(() => {
    const allRows = calculateYearlyBreakdown(
      data.entries,
      data.villageInfo.openingBalance
    );
    if (selectedYear === 'all') return allRows;
    return allRows.filter((r) => r.year === selectedYear);
  }, [data.entries, data.villageInfo.openingBalance, selectedYear]);

  const expenseCategories = useMemo(
    () => calculateExpenseByCategory(data.entries, selectedYear),
    [data.entries, selectedYear]
  );

  const templeRows = useMemo(() => {
    return (data.temples || []).map((t) => ({
      temple: t,
      ...calculateTempleSummary(data.templeEntries, t.id, selectedYear),
    }));
  }, [data.temples, data.templeEntries, selectedYear]);

  const festivalRows = useMemo(() => {
    const templeMap = {};
    for (const t of data.temples || []) templeMap[t.id] = t.name;

    return (data.festivals || [])
      .filter((f) => selectedYear === 'all' || getYearFromDate(f.date) === selectedYear)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .map((f) => ({
        festival: f,
        templeName: templeMap[f.templeId] || '',
        ...calculateFestivalSummary(data.templeEntries, f.id, selectedYear),
      }));
  }, [data.festivals, data.temples, data.templeEntries, selectedYear]);

  const handlePrint = () => {
    setPdfHint(false);
    window.print();
  };

  const handleDownloadPdf = () => {
    setPdfHint(true);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div className="space-y-8">
      {/* Print-only letterhead */}
      <div className="print-only border-b-2 border-[#14532D] pb-3 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold"><Bi text={data.villageInfo.name} /></h1>
            <p className="text-sm">{data.villageInfo.tagline} • DEMO – மாதிரி தகவல்</p>
          </div>
          <div className="text-right text-sm">
            <div>
              <strong>ஆண்டு / Year:</strong>{' '}
              {selectedYear === 'all' ? 'அனைத்து ஆண்டுகள் / All Years' : selectedYear}
            </div>
            <div>
              <strong>அச்சு தேதி / Printed on:</strong> {formatDate(getTodayISO())}
            </div>
          </div>
        </div>
      </div>

      {/* Screen Header + Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#14532D]"><Bi text="அறிக்கைகள் / Reports" /></h1>
          <p className="text-sm sm:text-base text-gray-600 mt-1 leading-snug">
            ஆண்டு வாரியான மற்றும் வகை வாரியான கணக்கு அறிக்கைகள் • Annual & category summaries
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[52px] px-3 sm:px-5 py-2.5 rounded-xl border-2 border-[#14532D] bg-white hover:bg-[#DCEFE0] text-[#14532D] font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="hidden sm:block w-5 h-5" />
            <Bi text="அச்சிடு / Print" size="0.72em" className="text-center sm:text-left sm:whitespace-nowrap" />
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="min-h-[52px] px-3 sm:px-5 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#15803D] text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <FileDown className="hidden sm:block w-5 h-5" />
            <Bi text="PDF பதிவிறக்கு / Download PDF" size="0.72em" className="text-center sm:text-left sm:whitespace-nowrap" />
          </button>
        </div>
      </div>

      {pdfHint && (
        <div className="no-print p-4 rounded-xl bg-amber-50 border-2 border-[#B8892B] flex items-center gap-3">
          <Info className="w-6 h-6 text-[#B8892B] shrink-0" />
          <p className="text-lg font-bold text-[#1F2937]">
            Printer-ல் &lsquo;Save as PDF&rsquo; தேர்வு செய்யவும் / Choose &ldquo;Save as PDF&rdquo; as the Printer destination.
          </p>
        </div>
      )}

      {/* Year selector */}
      <div className="no-print bg-white rounded-2xl p-4 shadow-sm border border-gray-200 max-w-sm">
        <label htmlFor="report-year" className="block text-base font-bold text-[#1F2937] mb-1.5">
          ஆண்டு தேர்வு / Select Year
        </label>
        <select
          id="report-year"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="w-full min-h-[52px] px-4 py-2.5 rounded-xl border-2 border-gray-300 bg-white text-[#1F2937] text-lg font-bold focus:outline-none focus:border-[#14532D]"
        >
          <option value="all">அனைத்து ஆண்டுகள் / All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {/* Selected Period Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="print-card bg-white rounded-2xl p-4 border-2 border-[#B8892B]/50">
          <div className="text-sm font-bold text-gray-600">ஆரம்ப இருப்பு / Opening Balance</div>
          <div className="text-2xl font-bold text-[#1F2937] mt-1">
            {formatMoney(summary.openingBalance)}
          </div>
        </div>
        <div className="print-card bg-white rounded-2xl p-4 border-2 border-[#15803D]/30">
          <div className="text-sm font-bold text-gray-600">மொத்த வரவு / Total Income</div>
          <div className="text-2xl font-bold text-[#15803D] mt-1">
            + {formatMoney(summary.totalIncome)}
          </div>
        </div>
        <div className="print-card bg-white rounded-2xl p-4 border-2 border-[#B91C1C]/30">
          <div className="text-sm font-bold text-gray-600">மொத்த செலவு / Total Expense</div>
          <div className="text-2xl font-bold text-[#B91C1C] mt-1">
            − {formatMoney(summary.totalExpense)}
          </div>
        </div>
        <div className="print-card bg-[#DCEFE0] rounded-2xl p-4 border-2 border-[#14532D]">
          <div className="text-sm font-bold text-[#14532D]">இறுதி கையிருப்பு / Closing Balance</div>
          <div className="text-2xl font-bold text-[#14532D] mt-1">
            {formatMoney(summary.closingBalance)}
          </div>
        </div>
      </div>

      {/* 1. Year-wise Income and Expense */}
      <section className="print-card bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-200 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="1. ஆண்டு வாரியான வரவு செலவு / Year-wise Income & Expense" /></h2>
        <div className="hidden md:block print-show overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#DCEFE0] text-[#14532D]">
                <th className="px-4 py-3 font-bold">ஆண்டு / Year</th>
                <th className="px-4 py-3 font-bold">ஆரம்ப இருப்பு / Opening</th>
                <th className="px-4 py-3 font-bold">வரவு / Income</th>
                <th className="px-4 py-3 font-bold">செலவு / Expense</th>
                <th className="px-4 py-3 font-bold">இறுதி இருப்பு / Closing Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {yearlyRows.map((row) => (
                <tr key={row.year}>
                  <td className="px-4 py-3 font-bold">{row.year}</td>
                  <td className="px-4 py-3">{formatMoney(row.openingBalance)}</td>
                  <td className="px-4 py-3 font-bold text-[#15803D]">
                    + {formatMoney(row.totalIncome)}
                  </td>
                  <td className="px-4 py-3 font-bold text-[#B91C1C]">
                    − {formatMoney(row.totalExpense)}
                  </td>
                  <td className="px-4 py-3 font-bold text-[#14532D]">
                    {formatMoney(row.closingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden no-print space-y-3">
          {yearlyRows.map((row) => (
            <div key={row.year} className="p-4 rounded-xl bg-[#FBF7EC] border border-[#B8892B]/50 space-y-2">
              <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                <span className="text-xl font-bold text-[#14532D]"><Bi text={`ஆண்டு ${row.year} / Year ${row.year}`} /></span>
                <span className="text-lg font-bold text-[#14532D]">{formatMoney(row.closingBalance)}</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 text-base">
                <div className="flex justify-between items-start gap-3">
                  <span className="text-gray-600 font-semibold"><Bi text="ஆரம்ப இருப்பு / Opening" size="0.75em" /></span>
                  <span className="font-bold">{formatMoney(row.openingBalance)}</span>
                </div>
                <div className="flex justify-between items-start gap-3">
                  <span className="text-gray-600 font-semibold"><Bi text="வரவு / Income" size="0.75em" /></span>
                  <span className="font-bold text-[#15803D]">+ {formatMoney(row.totalIncome)}</span>
                </div>
                <div className="flex justify-between items-start gap-3">
                  <span className="text-gray-600 font-semibold"><Bi text="செலவு / Expense" size="0.75em" /></span>
                  <span className="font-bold text-[#B91C1C]">− {formatMoney(row.totalExpense)}</span>
                </div>
                <div className="flex justify-between items-start gap-3 pt-1 border-t border-gray-200">
                  <span className="text-[#14532D] font-bold"><Bi text="இறுதி இருப்பு / Closing" size="0.75em" /></span>
                  <span className="font-bold text-[#14532D]">{formatMoney(row.closingBalance)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Category-wise Expenses (with plain CSS bars) */}
      <section className="print-card bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-200 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="2. வகை வாரியான செலவுகள் / Category-wise Expenses" /></h2>
        <BarList items={expenseCategories} />
      </section>

      {/* 3. Temple-wise Summary (temple own vs festival columns separated) */}
      <section className="print-card bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-200 space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="3. கோவில் வாரியான சுருக்கம் / Temple-wise Summary" /></h2>
          <p className="text-sm text-gray-600 mt-0.5">
            கோவில் கணக்கும் திருவிழா கணக்கும் தனித்தனியாகக் காட்டப்பட்டுள்ளன (இருமுறை கணக்கிடப்படவில்லை) • Temple own accounts and festival accounts are in separate columns.
          </p>
        </div>
        <div className="hidden md:block print-show overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#DCEFE0] text-[#14532D]">
                <th className="px-4 py-3 font-bold">கோவில் / Temple</th>
                <th className="px-4 py-3 font-bold">கோவில் வரவு / Own Income</th>
                <th className="px-4 py-3 font-bold">கோவில் செலவு / Own Expense</th>
                <th className="px-4 py-3 font-bold">கோவில் இருப்பு / Own Balance</th>
                <th className="px-4 py-3 font-bold">திருவிழா வரவு / Fest. Income</th>
                <th className="px-4 py-3 font-bold">திருவிழா செலவு / Fest. Expense</th>
                <th className="px-4 py-3 font-bold">திருவிழா இருப்பு / Fest. Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {templeRows.map((r) => (
                <tr key={r.temple.id}>
                  <td className="px-4 py-3 font-bold">{r.temple.name}</td>
                  <td className="px-4 py-3 text-[#15803D] font-semibold">
                    + {formatMoney(r.templeIncome)}
                  </td>
                  <td className="px-4 py-3 text-[#B91C1C] font-semibold">
                    − {formatMoney(r.templeExpense)}
                  </td>
                  <td className="px-4 py-3 font-bold text-[#14532D]">
                    {formatMoney(r.templeBalance)}
                  </td>
                  <td className="px-4 py-3 text-[#15803D] font-semibold">
                    + {formatMoney(r.festivalIncome)}
                  </td>
                  <td className="px-4 py-3 text-[#B91C1C] font-semibold">
                    − {formatMoney(r.festivalExpense)}
                  </td>
                  <td className="px-4 py-3 font-bold text-[#14532D]">
                    {formatMoney(r.festivalBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden no-print space-y-3">
          {templeRows.map((r) => (
            <div key={r.temple.id} className="p-4 rounded-xl bg-[#FBF7EC] border border-[#B8892B]/50 space-y-3">
              <div className="text-lg font-bold text-[#14532D] border-b border-gray-200 pb-2">
                {r.temple.name}
              </div>
              <div className="p-3 rounded-xl bg-white border border-gray-200 space-y-1 text-base">
                <div className="text-sm font-bold text-gray-600">கோவில் கணக்கு / Temple Own Accounts</div>
                <div className="flex justify-between">
                  <span>வரவு / Income:</span>
                  <span className="font-bold text-[#15803D]">+ {formatMoney(r.templeIncome)}</span>
                </div>
                <div className="flex justify-between">
                  <span>செலவு / Expense:</span>
                  <span className="font-bold text-[#B91C1C]">− {formatMoney(r.templeExpense)}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-gray-100">
                  <span className="font-bold">இருப்பு / Balance:</span>
                  <span className="font-bold text-[#14532D]">{formatMoney(r.templeBalance)}</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-gray-200 space-y-1 text-base">
                <div className="text-sm font-bold text-gray-600">திருவிழா கணக்கு / Festival Accounts</div>
                <div className="flex justify-between">
                  <span>வரவு / Income:</span>
                  <span className="font-bold text-[#15803D]">+ {formatMoney(r.festivalIncome)}</span>
                </div>
                <div className="flex justify-between">
                  <span>செலவு / Expense:</span>
                  <span className="font-bold text-[#B91C1C]">− {formatMoney(r.festivalExpense)}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-gray-100">
                  <span className="font-bold">இருப்பு / Balance:</span>
                  <span className="font-bold text-[#14532D]">{formatMoney(r.festivalBalance)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Festival-wise Summary */}
      <section className="print-card bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-200 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#14532D]"><Bi text="4. திருவிழா வாரியான சுருக்கம் / Festival-wise Summary" /></h2>
        {festivalRows.length === 0 ? (
          <p className="text-base text-gray-600">
            தேர்ந்தெடுத்த ஆண்டில் திருவிழாக்கள் இல்லை / No festivals for this period.
          </p>
        ) : (
          <>
            <div className="hidden md:block print-show overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#DCEFE0] text-[#14532D]">
                    <th className="px-4 py-3 font-bold">திருவிழா / Festival</th>
                    <th className="px-4 py-3 font-bold">கோவில் / Temple</th>
                    <th className="px-4 py-3 font-bold">தேதி / Date</th>
                    <th className="px-4 py-3 font-bold">வரவு / Income</th>
                    <th className="px-4 py-3 font-bold">செலவு / Expense</th>
                    <th className="px-4 py-3 font-bold">மீதம் / Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {festivalRows.map((r) => (
                    <tr key={r.festival.id}>
                      <td className="px-4 py-3 font-bold">{r.festival.name}</td>
                      <td className="px-4 py-3">{r.templeName}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {formatDate(r.festival.date)}
                      </td>
                      <td className="px-4 py-3 font-bold text-[#15803D]">
                        + {formatMoney(r.totalIncome)}
                      </td>
                      <td className="px-4 py-3 font-bold text-[#B91C1C]">
                        − {formatMoney(r.totalExpense)}
                      </td>
                      <td className="px-4 py-3 font-bold text-[#14532D]">
                        {formatMoney(r.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="md:hidden no-print space-y-3">
              {festivalRows.map((r) => (
                <div key={r.festival.id} className="p-4 rounded-xl bg-[#FBF7EC] border border-[#B8892B]/50 space-y-2 text-base">
                  <div className="font-bold text-lg text-[#14532D]">{r.festival.name}</div>
                  <div className="text-sm text-gray-700 font-semibold">
                    {r.templeName} • {formatDate(r.festival.date)}
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>வரவு / Income:</span>
                    <span className="font-bold text-[#15803D]">+ {formatMoney(r.totalIncome)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>செலவு / Expense:</span>
                    <span className="font-bold text-[#B91C1C]">− {formatMoney(r.totalExpense)}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-gray-200">
                    <span className="font-bold text-[#14532D]">மீதம் / Balance:</span>
                    <span className="font-bold text-[#14532D]">{formatMoney(r.balance)}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
