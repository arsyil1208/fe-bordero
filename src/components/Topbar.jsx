/**
 * @param {{ title: string, breadcrumb: string[] }} props
 */
export default function Topbar({ title = 'Upload Bordero', breadcrumb = ['Home', 'Bordero', 'Upload File'] }) {
  return (
    <header
      className="d-flex align-items-center px-4 bg-white border-bottom"
      style={{ height: 64, position: 'sticky', top: 0, zIndex: 50 }}
    >
      <div>
        <div className="fw-bold text-dark" style={{ fontSize: 16 }}>
          {title}
        </div>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0" style={{ fontSize: 11 }}>
            {breadcrumb.map((crumb, i) => {
              const isLast = i === breadcrumb.length - 1
              return (
                <li
                  key={crumb + i}
                  className={`breadcrumb-item ${isLast ? 'active fw-semibold' : 'text-secondary'}`}
                  style={isLast ? { color: '#6366f1' } : undefined}
                >
                  {crumb}
                </li>
              )
            })}
          </ol>
        </nav>
      </div>
    </header>
  )
}