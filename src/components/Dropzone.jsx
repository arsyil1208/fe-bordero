import { useState, useRef, useCallback } from 'react'

const ALLOWED_EXTS = ['.xlsx', '.xls', '.xlsb']
const ACCENT = '#0f766e'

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
      className="rounded-3 d-flex align-items-center gap-4 text-start py-4 px-4"
      style={{
        cursor: 'pointer',
        border: `1.5px dashed ${drag ? ACCENT : '#cbd5e1'}`,
        background: drag ? 'rgba(15,118,110,0.05)' : '#fff',
        transition: 'all .2s',
        minHeight: 110,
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
        className="rounded-circle d-flex align-items-center justify-content-center shrink-0"
        style={{ width: 48, height: 48, border: `1.5px solid ${ACCENT}` }}
      >
        <i className="bi bi-upload" style={{ fontSize: 18, color: ACCENT }} />
      </div>

      {/* Text */}
      <div className="grow">
        <p className="fw-semibold mb-1" style={{ fontSize: 14 }}>
          {drag ? (
            'Lepaskan file di sini'
          ) : (
            <>
              <span style={{ color: ACCENT, textDecoration: 'underline' }}>
                Klik untuk pilih file
              </span>{' '}
              atau seret ke area ini
            </>
          )}
        </p>
        <p className="text-secondary mb-2" style={{ fontSize: 12 }}>
          Periode otomatis terdeteksi dari nama file
        </p>
        <div className="d-flex gap-1 flex-wrap">
          {['XLSX', 'XLS', 'XLSB'].map((ext) => (
            <span
              key={ext}
              className="badge border fw-semibold"
              style={{
                fontSize: 10.5,
                background: '#f8fafc',
                color: '#475569',
                borderColor: '#e2e8f0',
                padding: '3px 8px',
              }}
            >
              {ext}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}