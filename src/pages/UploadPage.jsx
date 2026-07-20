import { useState } from 'react'
import CedantSearch  from '../components/CedantSearch'
import Dropzone      from '../components/Dropzone'
import FileItem      from '../components/FileItem'
import StatCard      from '../components/StatCard'
import StepIndicator from '../components/StepIndicator'
import Toast         from '../components/Toast'
import { STATS }     from '../constants/data'

export default function UploadPage() {
  const [cedant,   setCedant]   = useState(null)
  const [files,    setFiles]    = useState([])   // File[]
  const [metadata, setMetadata] = useState({})   // { [index]: { category, period, recDate } }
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

  // ── Upload handler — kirim ke FastAPI ─────────────────────────────────────
  const handleUpload = async () => {
    if (!cedant) {
      addToast('Pilih cedant terlebih dahulu', 'error')
      return
    }
    if (files.length === 0) {
      addToast('Tambahkan minimal satu file', 'error')
      return
    }

    setLoading(true)

    try {
      // Kirim tiap file satu per satu supaya metadata per-file bisa disertakan
      let successCount = 0
      for (let i = 0; i < files.length; i++) {
        const meta = metadata[i] || {}
        const formData = new FormData()
        formData.append('files', files[i])
        formData.append('cedant_code', cedant.code)
        formData.append('cedant_name', cedant.name)
        formData.append('category', meta.category || 'premi')
        formData.append('period', _periodToLabel(meta.period))  // "2025-06" → "Q2 2025"
        formData.append('received_date', meta.recDate || '')

        const res = await fetch('http://localhost:8000/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          addToast(`Gagal: ${files[i].name} — ${err.detail || res.statusText}`, 'error')
          continue
        }

        const data = await res.json()
        const item = Array.isArray(data) ? data[0] : data
        if (item?.success) {
          successCount++
        } else {
          addToast(`Error: ${item?.message || files[i].name}`, 'error')
        }
      }

      if (successCount > 0) {
        addToast(`${successCount} file berhasil diupload untuk ${cedant.name}`)
        setFiles([])
        setMetadata({})
        setCedant(null)
      }
    } catch (err) {
      addToast(`Koneksi ke server gagal: ${err.message}`, 'error')
    } finally {
      setLoading(false)
    }
  }

  // Konversi "2025-06" → "Q2 2025"
  const _periodToLabel = (monthVal) => {
    if (!monthVal) return ''
    const [year, month] = monthVal.split('-')
    const qMap = { '03': 'Q1', '06': 'Q2', '09': 'Q3', '12': 'Q4' }
    const q = qMap[month] || `M${month}`
    return `${q} ${year}`
  }

  // ── Reset all ───────────────────────────────────────────────────────────────
  const handleCancel = () => {
    setFiles([])
    setMetadata({})
    setCedant(null)
  }

  // Current step for StepIndicator (1 | 2 | 3)
  const currentStep = cedant ? (files.length > 0 ? 3 : 2) : 1

  return (
    <main className="p-4" style={{ background: '#f1f5f9', minHeight: '100vh' }}>

      {/* Stats row */}
      <div className="row g-3 mb-4">
        {STATS.map((s) => (
          <div key={s.label} className="col-12 col-md-4">
            <StatCard {...s} />
          </div>
        ))}
      </div>

      {/* Upload card */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

        {/* Card header */}
        <div className="card-header bg-white border-bottom d-flex align-items-center justify-content-between py-3 px-4">
          <div>
            <div className="fw-bold text-dark" style={{ fontSize: 15 }}>
              Upload Bordero
            </div>
            <div className="text-secondary" style={{ fontSize: 12 }}>
              Unggah file bordero premi &amp; klaim dalam format Excel
            </div>
          </div>
          <StepIndicator step={currentStep} />
        </div>

        {/* Card body */}
        <div className="card-body px-4 py-4">

          {/* Step 1 — Pilih Cedant */}
          <div className="mb-4">
            <div className="d-flex align-items-center gap-2 fw-semibold mb-2" style={{ fontSize: 13 }}>
              <span
                className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                style={{ width: 20, height: 20, fontSize: 10, background: '#6366f1' }}
              >
                1
              </span>
              Cari &amp; Pilih Cedant (Status Aktif)
            </div>
            <CedantSearch selected={cedant} onSelect={setCedant} />
          </div>

          {/* Step 2 — Dropzone */}
          <div className="mb-4">
            <div className="d-flex align-items-center gap-2 fw-semibold mb-2" style={{ fontSize: 13 }}>
              <span
                className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                style={{ width: 20, height: 20, fontSize: 10, background: '#6366f1' }}
              >
                2
              </span>
              Upload File Bordero
            </div>
            <Dropzone onFiles={handleFiles} />
          </div>

          {/* Step 3 — File list */}
          {files.length > 0 && (
            <div className="mb-2">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="fw-semibold" style={{ fontSize: 13 }}>
                  Dokumen yang Diunggah
                </span>
                <span
                  className="badge rounded-pill text-white"
                  style={{ fontSize: 11, background: '#6366f1' }}
                >
                  {files.length}
                </span>
              </div>
              <div className="d-flex flex-column gap-2">
                {files.map((f, i) => (
                  <FileItem
                    key={`${f.name}-${i}`}
                    file={f}
                    onRemove={() => removeFile(i)}
                    onChange={(meta) => updateMeta(i, meta)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Empty hint when cedant selected but no files yet */}
          {files.length === 0 && cedant && (
            <div
              className="text-center text-secondary rounded-3 border py-4"
              style={{ fontSize: 13, background: '#f8fafc', borderStyle: 'dashed' }}
            >
              Belum ada file. Seret atau klik area di atas untuk menambahkan.
            </div>
          )}
        </div>

        {/* Card footer — action buttons */}
        <div
          className="card-footer bg-light border-top d-flex justify-content-end gap-2 px-4 py-3"
        >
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
              background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
              boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
              opacity: loading || !cedant || files.length === 0 ? 0.6 : 1,
            }}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                />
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
      </div>

      {/* Toast notifications */}
      <Toast toasts={toasts} />
    </main>
  )
}
