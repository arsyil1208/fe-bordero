import { useState } from 'react'
import CedantSearch from '../components/CedantSearch'
import Dropzone     from '../components/Dropzone'
import FileItem     from '../components/FileItem'
import Toast        from '../components/Toast'

export default function UploadPage() {
  const [cedant,   setCedant]   = useState(null)
  const [files,    setFiles]    = useState([])   // File[]
  const [, setMetadata] = useState({})   // { [index]: { category, cob, period, recDate } }
  const [loading,  setLoading]  = useState(false)
  const [toasts,   setToasts]   = useState([])

  // ── Toast helper ────────────────────────────────────────────────────────────
  const addToast = (msg, type = 'success') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, msg, type }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500)
  }

  // ── Add files (skip duplicates) ─────────────────────────────────────────────
  const handleFiles = (newFiles) => {
    setFiles((prev) => {
      const existing = new Set(prev.map((f) => f.name))
      const fresh = newFiles.filter((f) => !existing.has(f.name))
      if (fresh.length < newFiles.length) {
        addToast('Beberapa file sudah ada dalam daftar', 'error')
      }
      return [...prev, ...fresh]
    })
  }

  // ── Remove file by index ────────────────────────────────────────────────────
  const removeFile = (idx) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx))
    setMetadata((prev) => {
      const next = { ...prev }
      delete next[idx]
      return next
    })
  }

  // ── Update metadata for a single file ──────────────────────────────────────
  const updateMeta = (idx, meta) => {
    setMetadata((prev) => ({ ...prev, [idx]: meta }))
  }

  // ── Upload handler ─────────────────────────────────────────────────────────
  // NOTE: belum tersambung ke backend/database — ini baru simulasi tampilan.
  const handleUpload = () => {
    if (!cedant) {
      addToast('Pilih cedant terlebih dahulu', 'error')
      return
    }
    if (files.length === 0) {
      addToast('Tambahkan minimal satu file', 'error')
      return
    }

    setLoading(true)
    setTimeout(() => {
      addToast(`${files.length} file berhasil diupload untuk ${cedant.name}`)
      setFiles([])
      setMetadata({})
      setCedant(null)
      setLoading(false)
    }, 600)
  }

  // ── Reset all ───────────────────────────────────────────────────────────────
  const handleCancel = () => {
    setFiles([])
    setMetadata({})
    setCedant(null)
  }

  return (
    <main className="p-4" style={{ background: '#f1f5f9', minHeight: '100vh' }}>

      {/* Page header */}
      <div className="mb-3">
        <div className="fw-bold text-dark" style={{ fontSize: 17 }}>
          Upload Bordero
        </div>
        <div className="text-secondary" style={{ fontSize: 12.5 }}>
          Unggah file bordero premi &amp; klaim dalam format Excel
        </div>
      </div>

      {/* Satu panel: cedant + dropzone + daftar file */}
      <div className="bg-white rounded-4 p-4 mb-3">
        <div className="mb-2">
          <label className="form-label fw-semibold" style={{ fontSize: 13 }}>
            Cedant
          </label>
          <CedantSearch selected={cedant} onSelect={setCedant} />
        </div>

        <hr className="my-4" style={{ borderColor: '#f1f5f9' }} />

        <div>
          <label className="form-label fw-semibold" style={{ fontSize: 13 }}>
            File
          </label>
          <Dropzone onFiles={handleFiles} />
        </div>

        {files.length > 0 && (
          <div className="d-flex flex-column gap-2 mt-3">
            {files.map((f, i) => (
              <FileItem
                key={`${f.name}-${i}`}
                file={f}
                onRemove={() => removeFile(i)}
                onChange={(meta) => updateMeta(i, meta)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="d-flex justify-content-end gap-2">
        <button
          className="btn btn-outline-secondary"
          onClick={handleCancel}
          disabled={loading}
          style={{ fontSize: 13.5 }}
        >
          Batal
        </button>
        <button
          className="btn text-white fw-semibold"
          onClick={handleUpload}
          disabled={loading || !cedant || files.length === 0}
          style={{
            fontSize: 13.5,
            background: '#0f766e',
            border: 'none',
            opacity: loading || !cedant || files.length === 0 ? 0.6 : 1,
          }}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
              Mengupload...
            </>
          ) : (
            <>
              <i className="bi bi-cloud-arrow-up me-1" />
              Upload {files.length > 0 ? `(${files.length} file)` : ''}
            </>
          )}
        </button>
      </div>

      <Toast toasts={toasts} />
    </main>
  )
}