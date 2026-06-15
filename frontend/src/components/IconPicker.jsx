import { useState, useRef, useEffect, useCallback } from "react"
import { S } from "../styles.js"

const ICONIFY_API = "https://api.iconify.design"

const DEFAULT_SEARCHES = [
  { label: "Food", query: "food" },
  { label: "Drink", query: "drink" },
  { label: "Kitchen", query: "kitchen" },
  { label: "Vegetables", query: "vegetable" },
  { label: "Meat", query: "meat" },
  { label: "Dessert", query: "dessert" },
  { label: "Mood", query: "mood" },
  { label: "Fire", query: "fire" },
]

// Render an Iconify icon as an inline SVG via their API
function IconifyIcon({ icon, size = 24, color = "currentColor", style = {} }) {
  const [svg, setSvg] = useState(null)
  useEffect(() => {
    if (!icon) return
    const [prefix, name] = icon.includes(":") ? icon.split(":") : ["tabler", icon]
    fetch(`${ICONIFY_API}/${prefix}/${name}.svg?color=${encodeURIComponent(color)}&width=${size}&height=${size}`)
      .then(r => r.text())
      .then(setSvg)
      .catch(() => setSvg(null))
  }, [icon, size, color])

  if (!svg) return <span style={{ width: size, height: size, display: "inline-block" }} />
  return <span style={{ display: "inline-flex", alignItems: "center", ...style }} dangerouslySetInnerHTML={{ __html: svg }} />
}

export { IconifyIcon }

export default function IconPicker({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [activePreset, setActivePreset] = useState("Food")
  const panelRef = useRef(null)
  const debounceRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [open])

  const search = useCallback(async (q) => {
    if (!q.trim()) return
    setLoading(true)
    try {
      const res = await fetch(`${ICONIFY_API}/search?query=${encodeURIComponent(q)}&limit=64&prefixes=tabler,ph,mdi,lucide,bi,ri`)
      const data = await res.json()
      setResults(data.icons || [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Debounced search on query change
  useEffect(() => {
    if (!query.trim()) return
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => search(query), 350)
    return () => clearTimeout(debounceRef.current)
  }, [query, search])

  // Load preset on open
  const loadPreset = async (preset) => {
    setActivePreset(preset.label)
    setQuery("")
    setLoading(true)
    try {
      const res = await fetch(`${ICONIFY_API}/search?query=${encodeURIComponent(preset.query)}&limit=64&prefixes=tabler,ph,mdi`)
      const data = await res.json()
      setResults(data.icons || [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleOpen = () => {
    setOpen(true)
    if (results.length === 0) loadPreset(DEFAULT_SEARCHES[0])
  }

  const select = (icon) => { onChange(icon); setOpen(false) }

  return (
    <div style={{ position: "relative" }} ref={panelRef}>

      {/* Preview button */}
      <div style={S.iconPreviewBtn} onClick={handleOpen}>
        {value
          ? <IconifyIcon icon={value} size={28} color="#F5E642" />
          : <span style={{ width: 28, height: 28, background: "#222", display: "inline-block" }} />
        }
        <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 14, color: "#888", letterSpacing: .5, flex: 1 }}>
          {value ? value : "BROWSE ICONS"}
        </span>
        <i className="ti ti-chevron-down" style={{ color: "#555", fontSize: 14 }} />
      </div>

      {/* Panel */}
      {open && (
        <div style={{ ...S.iconPanel, position: "absolute", top: "100%", left: 0, right: 0, zIndex: 400 }}>

          {/* Search */}
          <div style={S.iconSearchWrap}>
            <i className="ti ti-search" style={{ color: "#888", fontSize: 16, flexShrink: 0 }} />
            <input
              style={S.iconSearchInp}
              placeholder="Search 200,000+ icons..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              autoFocus
            />
            {query && <span style={{ cursor: "pointer", color: "#888", fontSize: 13 }} onClick={() => { setQuery(""); loadPreset(DEFAULT_SEARCHES[0]) }}>✕</span>}
          </div>

          {/* Preset chips — shown when not searching */}
          {!query && (
            <div style={{ ...S.iconCatRow, scrollbarWidth: "none" }}>
              {DEFAULT_SEARCHES.map(p => (
                <div key={p.label} style={S.iconCatChip(p.label === activePreset)} onClick={() => loadPreset(p)}>
                  {p.label}
                </div>
              ))}
            </div>
          )}

          {/* Grid */}
          <div style={{ ...S.iconGrid, gridTemplateColumns: "repeat(8,1fr)", maxHeight: 280 }}>
            {loading && (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "1.5rem", color: "#555", fontFamily: "'Barlow Condensed',sans-serif", fontSize: 13, letterSpacing: 1 }}>
                SEARCHING...
              </div>
            )}
            {!loading && results.length === 0 && (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "1.5rem", color: "#555", fontFamily: "'Barlow Condensed',sans-serif", fontSize: 13, letterSpacing: 1 }}>
                NO ICONS FOUND
              </div>
            )}
            {!loading && results.map(icon => (
              <div
                key={icon}
                style={S.iconCell(icon === value)}
                onClick={() => select(icon)}
                title={icon}
              >
                <IconifyIcon icon={icon} size={22} color={icon === value ? "#F5E642" : "#888"} />
              </div>
            ))}
          </div>

          {/* Count */}
          {!loading && results.length > 0 && (
            <div style={S.iconCount}>
              {results.length} ICONS{query ? ` FOR "${query.toUpperCase()}"` : ` — ${activePreset.toUpperCase()}`}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
