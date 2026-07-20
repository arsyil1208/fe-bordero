import { useState, useRef, useEffect } from 'react'
import { CEDANTS } from '../constants/data'

/**
 * @param {{
 *   selected: { code: string, name: string } | null,
 *   onSelect: (cedant: object | null) => void
 * }} props
 */
export default function CedantSearch({ selected, onSelect }) {
  const [query, setQuery]   = useState('')
  const [open, setOpen]     = useState(false)
  const containerRef        = useRef(null)

  const filtered = CEDANTS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.code.includes(query)
  ).slice(0, 8)

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // ── Selected state ──────────────────────────────────────────────────────────
  if (selected) {
    return (
      <div
        className="d-flex align-items-center gap-2 rounded-2 border px-3 py-2"
        style={{ background: '#ede9fe', borderColor: '#c4b5fd', fontSize: 13.5 }}
      >
        <i className="bi bi-building-check" style={{ color: '#6366f1' }} />
        <span className="fw-semibold" style={{ color: '#4338ca' }}>
          {selected.code} — {selected.name}
        </span>
        <button
          className="btn btn-sm ms-auto border-0 p-0 text-secondary d-flex align-items-center"
          onClick={() => onSelect(null)}
          title="Hapus pilihan"
        >
          <i className="bi bi-x-lg" style={{ fontSize: 13 }} />
        </button>
      </div>
    )
  }

  // ── Search state ────────────────────────────────────────────────────────────
  return (
    <div className="position-relative" ref={containerRef}>
      <div className="input-group">
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-search text-secondary" style={{ fontSize: 14 }} />
        </span>
        <input
          type="text"
          className="form-control border-start-0 ps-0"
          placeholder="Cari kode atau nama cedant (status aktif)..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          style={{ fontSize: 13.5 }}
        />
      </div>

      {open && query.length > 0 && (
        <ul
          className="list-group position-absolute w-100 shadow-lg"
          style={{ top: 'calc(100% + 4px)', zIndex: 300, maxHeight: 220, overflowY: 'auto' }}
        >
          {filtered.length > 0 ? (
            filtered.map((c) => (
              <li
                key={c.code}
                className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                style={{ fontSize: 13.5, cursor: 'pointer' }}
                onMouseDown={() => {
                  onSelect(c)
                  setQuery('')
                  setOpen(false)
                }}
              >
                <span>{c.name}</span>
                <span
                  className="badge rounded-pill bg-light text-secondary border"
                  style={{ fontSize: 11 }}
                >
                  {c.code}
                </span>
              </li>
            ))
          ) : (
            <li className="list-group-item text-muted" style={{ fontSize: 13 }}>
              Tidak ada hasil ditemukan
            </li>
          )}
        </ul>
      )}
    </div>
  )
}
