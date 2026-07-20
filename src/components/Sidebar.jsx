import { useState } from 'react'
import { NAV_LINKS } from '../constants/data'

export default function Sidebar() {
  const [active, setActive] = useState('Upload File')

  return (
    <div
      className="d-flex flex-column flex-shrink-0"
      style={{ width: 240, minHeight: '100vh', background: '#1e1b4b' }}
    >
      {/* Logo */}
      <div className="px-3 py-4 border-bottom border-white border-opacity-10">
        <div className="d-flex align-items-center gap-2">
          <div
            className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
            style={{
              width: 38,
              height: 38,
              background: 'linear-gradient(135deg, #6366f1, #0ea5e9)',
            }}
          >
            <i className="bi bi-building text-white fs-5" />
          </div>
          <div>
            <div
              className="text-white fw-bold"
              style={{ fontSize: 14, lineHeight: 1.2 }}
            >
              Indonesia Re
            </div>
            <div
              className="text-uppercase fw-semibold"
              style={{
                fontSize: 9,
                color: 'rgba(255,255,255,0.4)',
                letterSpacing: '0.07em',
              }}
            >
              Treaty Management
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow-1 px-2 py-3">
        <ul className="nav flex-column gap-1">
          {NAV_LINKS.map((item) => (
            <li className="nav-item" key={item.label}>
              <button
                onClick={() => setActive(item.label)}
                className="nav-link d-flex align-items-center gap-2 rounded-2 w-100 border-0 px-3 py-2"
                style={{
                  fontSize: 13.5,
                  fontWeight: active === item.label ? 600 : 400,
                  background:
                    active === item.label
                      ? 'rgba(99,102,241,0.3)'
                      : 'transparent',
                  color:
                    active === item.label
                      ? '#fff'
                      : 'rgba(255,255,255,0.55)',
                  transition: 'all .15s',
                }}
              >
                <i
                  className={`bi ${item.icon}`}
                  style={{ fontSize: 15, width: 18, textAlign: 'center' }}
                />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
