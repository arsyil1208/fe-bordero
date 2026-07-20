import { useState, useRef, useCallback } from 'react'

const ALLOWED_EXTS = ['.xlsx', '.xls', '.xlsb']

/**
 * @param {{ onFiles: (files: File[]) => void }} props
 */
export default function Dropzone({ onFiles }) {
  const [drag, setDrag] = useState(false)
  const inputRef        = useRef(null)

  const processFiles = useCallback((fileList) => {
    const valid = Array.from(fileList).filter((f) =>
      ALLOWED_EXTS.some((ext) => f.name.toLowerCase().endsWith(ext))
    )
    if (valid.length > 0) onFiles(valid)
  }, [onFiles])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDrag(false)
    processFiles(e.dataTransfer.files)
  }, [processFiles])

  return (
    <div
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
      onDragLeave={() => setDrag(false)}
      onDrop={handleDrop}
      className="rounded-3 d-flex flex-column align-items-center justify-content-center text-center py-5 px-4"
      style={{
        cursor: 'pointer',
        border: `2px dashed ${drag ? '#6366f1' : '#cbd5e1'}`,
        background: drag ? 'rgba(99,102,241,0.05)' : '#f8fafc',
        transition: 'all .2s',
        minHeight: 200,
      }}
    >
      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ALLOWED_EXTS.join(',')}
        className="d-none"
        onChange={(e) => processFiles(e.target.files)}
      />

      {/* Icon */}
      <div
        className="rounded-3 d-flex align-items-center justify-content-center mb-3"
        style={{
          width: 60,
          height: 60,
          background: 'linear-gradient(135deg, #6366f1, #0ea5e9)',
          boxShadow: '0 8px 24px rgba(99,102,241,0.25)',
        }}
      >
        <i className="bi bi-cloud-arrow-up text-white" style={{ fontSize: 28 }} />
      </div>

      {/* Text */}
      <p className="fw-semibold mb-1" style={{ fontSize: 15 }}>
        {drag ? (
          'Lepaskan file di sini'
        ) : (
          <>
            <span className="text-primary text-decoration-underline">
              Klik untuk pilih
            </span>{' '}
            atau seret file ke sini
          </>
        )}
      </p>
      <p className="text-secondary mb-3" style={{ fontSize: 12.5 }}>
        Periode otomatis terdeteksi dari nama file
      </p>

      {/* Format badges */}
      <div className="d-flex gap-2 justify-content-center flex-wrap">
        {['XLSX', 'XLS', 'XLSB'].map((ext) => (
          <span
            key={ext}
            className="badge border fw-semibold"
            style={{
              fontSize: 11,
              background: '#f0fdf4',
              color: '#15803d',
              borderColor: '#86efac',
              padding: '4px 10px',
            }}
          >
            {ext}
          </span>
        ))}
      </div>
    </div>
  )
}
