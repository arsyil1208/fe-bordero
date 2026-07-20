import { useState } from 'react'
import { NAV_LINKS } from '../constants/data'

/**
 * @param {{
 *   active: string,                 // key halaman yang sedang aktif, mis. 'bordero-premi'
 *   onNavigate: (key: string) => void
 * }} props
 */
export default function Sidebar({ active, onNavigate }) {
  // Grup yang sedang terbuka (dropdown). Default terbuka jika halaman aktif ada di dalamnya.
  const [openGroup, setOpenGroup] = useState(() => {
    const parent = NAV_LINKS.find((item) => item.children?.some((c) => c.key === active))
    return parent?.key ?? null
  })

  const isChildActive = (item) => item.children?.some((c) => c.key === active)

  const handleParentClick = (item) => {
    if (item.children) {
      setOpenGroup((prev) => (prev === item.key ? null : item.key))
    } else {
      onNavigate(item.key)
    }
  }

  return (
    <div
      className="d-flex flex-column shrink-0"
      style={{ width: 240, minHeight: '100vh', background: '#1e1b4b' }}
    >
      {/* Logo */}
      <div className="px-3 py-4 border-bottom border-white border-opacity-10">
        <div className="d-flex align-items-center gap-2">
          <div
            className="rounded-3 d-flex align-items-center justify-content-center shrink-0"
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
      <nav className="grow px-2 py-3">
        <ul className="nav flex-column gap-1">
          {NAV_LINKS.map((item) => {
            const hasChildren = !!item.children
            const parentActive = active === item.key || isChildActive(item)
            const isOpen = openGroup === item.key

            return (
              <li className="nav-item" key={item.key}>
                <button
                  onClick={() => handleParentClick(item)}
                  className="nav-link d-flex align-items-center gap-2 rounded-2 w-100 border-0 px-3 py-2"
                  style={{
                    fontSize: 13.5,
                    fontWeight: parentActive ? 600 : 400,
                    background: parentActive ? 'rgba(99,102,241,0.3)' : 'transparent',
                    color: parentActive ? '#fff' : 'rgba(255,255,255,0.55)',
                    transition: 'all .15s',
                  }}
                >
                  <i
                    className={`bi ${item.icon}`}
                    style={{ fontSize: 15, width: 18, textAlign: 'center' }}
                  />
                  <span className="grow text-start">{item.label}</span>
                  {hasChildren && (
                    <i
                      className="bi bi-chevron-down"
                      style={{
                        fontSize: 11,
                        transition: 'transform .2s',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  )}
                </button>

                {/* Submenu */}
                {hasChildren && isOpen && (
                  <ul className="nav flex-column gap-1 mt-1 mb-1">
                    {item.children.map((child) => {
                      const childActive = active === child.key
                      return (
                        <li className="nav-item" key={child.key}>
                          <button
                            onClick={() => onNavigate(child.key)}
                            className="nav-link d-flex align-items-center gap-2 rounded-2 w-100 border-0 py-2"
                            style={{
                              fontSize: 13,
                              paddingLeft: 44,
                              fontWeight: childActive ? 600 : 400,
                              background: childActive ? 'rgba(99,102,241,0.25)' : 'transparent',
                              color: childActive ? '#fff' : 'rgba(255,255,255,0.5)',
                              transition: 'all .15s',
                            }}
                          >
                            <i
                              className="bi bi-dot"
                              style={{ fontSize: 16, width: 10, textAlign: 'center' }}
                            />
                            {child.label}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}