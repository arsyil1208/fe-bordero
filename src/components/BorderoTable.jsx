/**
 * @param {{
 *   columns: { key: string, label: string }[],
 *   data: object[],
 *   loading?: boolean
 * }} props
 */
export default function BorderoTable({ columns, data, loading = false }) {
  return (
    <div className="rounded-4 overflow-hidden" style={{ border: '1px solid #e2e8f0' }}>
      <div style={{ maxHeight: 460, overflow: 'auto' }}>
        <table className="table table-hover mb-0" style={{ fontSize: 12.5, minWidth: columns.length * 130 }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="text-uppercase fw-semibold"
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.02em',
                    background: '#334155',
                    color: '#e2e8f0',
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                    whiteSpace: 'nowrap',
                    padding: '10px 14px',
                  }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="text-center text-secondary py-5">
                  <span className="spinner-border spinner-border-sm me-2" />
                  Memuat data...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center text-secondary py-5">
                  <i className="bi bi-inbox d-block mb-2" style={{ fontSize: 26, color: '#cbd5e1' }} />
                  Belum ada data
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr key={i}>
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="align-middle"
                      style={{ whiteSpace: 'nowrap', padding: '10px 14px' }}
                    >
                      {row[col.key] ?? '-'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}