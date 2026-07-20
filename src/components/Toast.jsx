/**
 * @param {{
 *   toasts: Array<{ id: number, msg: string, type: 'success' | 'error' }>
 * }} props
 */
export default function Toast({ toasts }) {
  if (toasts.length === 0) return null

  return (
    <div
      className="position-fixed d-flex flex-column gap-2"
      style={{ bottom: 24, right: 24, zIndex: 9999, minWidth: 300 }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`alert mb-0 d-flex align-items-center gap-2 shadow-lg border-0 ${
            t.type === 'error' ? 'alert-danger' : 'alert-success'
          }`}
          style={{ fontSize: 13.5 }}
          role="alert"
        >
          <i
            className={`bi ${
              t.type === 'error' ? 'bi-x-circle-fill' : 'bi-check-circle-fill'
            }`}
            style={{ fontSize: 16 }}
          />
          {t.msg}
        </div>
      ))}
    </div>
  )
}
