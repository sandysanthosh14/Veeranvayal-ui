import Bi from './Bi';

export default function DataTable({ columns, rows, renderMobileCard, keyField = 'id' }) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#DCEFE0] text-[#14532D] border-b-2 border-[#14532D]/20">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`px-4 py-3.5 text-base font-bold ${col.headerClassName || ''}`}
                  >
                    <Bi text={col.label} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rows.map((row, idx) => (
                <tr key={row[keyField] || idx} className="hover:bg-[#FBF7EC]/60 align-top">
                  {columns.map((col) => (
                    <td key={col.key} className={`px-4 py-3.5 text-base ${col.cellClassName || ''}`}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="md:hidden space-y-3">
        {rows.map((row, idx) => (
          <div
            key={row[keyField] || idx}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-4"
          >
            {renderMobileCard ? (
              renderMobileCard(row)
            ) : (
              <div className="space-y-2">
                {columns.map((col) => (
                  <div key={col.key} className="flex flex-col">
                    <span className="text-sm font-bold text-gray-600">{col.label}</span>
                    <div className="text-base font-medium text-[#1F2937]">
                      {col.render ? col.render(row) : row[col.key]}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
