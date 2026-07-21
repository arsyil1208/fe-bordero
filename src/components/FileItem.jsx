import { useState, useEffect } from 'react'
import { formatBytes, getExt, detectQuarterYear, detectCategory } from '../utils/fileUtils'
import { COB_OPTIONS } from '../constants/data'

const CATEGORY_STYLE = {
  all: { bg: '#f1f5f9', color: '#334155', border: '#cbd5e1' },
  premi: { bg: '#f0fdfa', color: '#0f766e', border: '#5eead4' },
  claim: { bg: '#f8fafc', color: '#475569', border: '#cbd5e1' },
}

/**
 * @param {{
 *   file: File,
 *   onRemove: () => void,
 *   onChange: (meta: { category: string, cob: string, year: string, quarter: string }) => void
 * }} props
 */
export default function FileItem({ file, onRemove, onChange }) {
  const ext = getExt(file.name)
  const detected = detectQuarterYear(file.name)

  const [category, setCategory] = useState(() => detectCategory(file.name))
  const [cob,      setCob]      = useState('')
  const [year,     setYear]     = useState(detected.year)
  const [quarter,  setQuarter]  = useState(detected.quarter)

  // Bubble up changes to parent
  useEffect(() => {
    onChange({ category, cob, year, quarter })
  }, [category, cob, year, quarter, onChange])

  const catStyle = CATEGORY_STYLE[category]

  return (
    <div
      className="d-flex align-items-center gap-3 rounded-3 border p-3 bg-white"
      style={{ transition: 'box-shadow .2s' }}
    >
      {/* Extension badge */}
      <div
        className="rounded-2 d-flex align-items-center justify-content-center shrink-0 fw-bold"
        style={{
          width: 40,
          height: 40,
          background: '#d1fae5',
          color: '#065f46',
          fontSize: 10,
          letterSpacing: '0.03em',
        }}
      >
        {ext}
      </div>

      {/* File info */}
      <div className="grow" style={{ minWidth: 0 }}>
        <div
          className="fw-semibold text-dark text-truncate"
          style={{ fontSize: 13 }}
          title={file.name}
        >
          {file.name}
        </div>
        <div className="text-secondary d-flex gap-2" style={{ fontSize: 11 }}>
          <span>{formatBytes(file.size)}</span>
          <span>•</span>
          <span>Baru ditambahkan</span>
        </div>
      </div>

      {/* Controls */}
      <div className="d-flex align-items-center gap-2 shrink-0 flex-wrap justify-content-end">
        {/* COB */}
        <select
          className="form-select form-select-sm"
          value={cob}
          onChange={(e) => setCob(e.target.value)}
          title="Class of Business"
          style={{ width: 130, fontSize: 12.5 }}
        >
          <option value="">Pilih COB</option>
          {COB_OPTIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Category */}
        <select
          className="form-select form-select-sm fw-semibold"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            width: 90,
            fontSize: 12.5,
            background: catStyle.bg,
            color: catStyle.color,
            border: `1.5px solid ${catStyle.border}`,
          }}
        >
          <option value="all">All</option>
          <option value="premi">Premi</option>
          <option value="claim">Claim</option>
        </select>

        {/* Kuartal */}
        <input
          type="text"
          className="form-control form-control-sm text-center"
          value={quarter}
          onChange={(e) => setQuarter(e.target.value.toUpperCase().slice(0, 2))}
          title="Kuartal"
          placeholder="Kuartal"
          style={{ width: 80, fontSize: 12.5 }}
        />

        {/* Tahun */}
        <input
          type="text"
          inputMode="numeric"
          className="form-control form-control-sm text-center"
          value={year}
          onChange={(e) => setYear(e.target.value.replace(/\D/g, '').slice(0, 4))}
          title="Tahun"
          placeholder="Tahun"
          style={{ width: 80, fontSize: 12.5 }}
        />

        {/* Remove button */}
        <button
          className="btn btn-sm d-flex align-items-center justify-content-center"
          onClick={onRemove}
          title="Hapus file"
          style={{
            width: 30,
            height: 30,
            background: '#fee2e2',
            color: '#ef4444',
            border: 'none',
            borderRadius: 8,
            padding: 0,
          }}
        >
          <i className="bi bi-x-lg" style={{ fontSize: 13 }} />
        </button>
      </div>
    </div>
  )
}