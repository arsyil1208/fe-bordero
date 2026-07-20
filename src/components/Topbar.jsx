export default function Topbar() {
  return (
    <header
      className="d-flex align-items-center justify-content-between px-4 bg-white border-bottom"
      style={{ height: 64, position: 'sticky', top: 0, zIndex: 50 }}
    >
      {/* Left: title + breadcrumb */}
      <div>
        <div className="fw-bold text-dark" style={{ fontSize: 16 }}>
          Upload Bordero
        </div>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0" style={{ fontSize: 11 }}>
            <li className="breadcrumb-item text-secondary">Home</li>
            <li className="breadcrumb-item text-secondary">Bordero</li>
            <li
              className="breadcrumb-item active fw-semibold"
              style={{ color: '#6366f1' }}
            >
              Upload File
            </li>
          </ol>
        </nav>
      </div>

      {/* Right: action buttons */}
      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-light border rounded-3 d-flex align-items-center justify-content-center position-relative"
          style={{ width: 36, height: 36, padding: 0 }}
          title="Notifikasi"
        >
          <i className="bi bi-bell" style={{ fontSize: 15 }} />
          <span
            className="position-absolute bg-danger rounded-circle border border-white"
            style={{ width: 8, height: 8, top: 7, right: 7 }}
          />
        </button>

        <button
          className="btn btn-light border rounded-3 d-flex align-items-center justify-content-center"
          style={{ width: 36, height: 36, padding: 0 }}
          title="Bantuan"
        >
          <i className="bi bi-question-circle" style={{ fontSize: 15 }} />
        </button>

        <div className="vr mx-1" style={{ height: 24 }} />

        <button
          className="btn btn-light border rounded-3 d-flex align-items-center justify-content-center"
          style={{ width: 36, height: 36, padding: 0 }}
          title="Keluar"
        >
          <i className="bi bi-box-arrow-right" style={{ fontSize: 15 }} />
        </button>
      </div>
    </header>
  )
}
