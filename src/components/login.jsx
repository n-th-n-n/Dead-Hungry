import { useState } from "react"
import { LOGIN_API } from "../../lib/api.ts"
import { BLACK, BLACK_92, CREAM, GREY_0D, GREY_14, GREY_1A, GREY_22, GREY_33, GREY_55, GREY_88, PINK, RED, YELLOW } from "../styles.js"

export default function Login({ onSuccess, onClose }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const res = await fetch(LOGIN_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || "Login failed")
      } else {
        onSuccess(data.username)
      }
    } catch {
      setError("Network error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={st.container} onClick={e => { if (onClose && e.target === e.currentTarget) onClose() }}>
      <form style={st.form} onSubmit={handleSubmit}>
        {onClose && (
          <div style={st.close} onClick={onClose} title="Close"
            onMouseEnter={e => e.currentTarget.style.borderColor = YELLOW}
            onMouseLeave={e => e.currentTarget.style.borderColor = GREY_33}>
            <i className="ti ti-x" style={{ fontSize: 16 }} />
          </div>
        )}
        <div style={st.logoWrap}>
          <div style={st.tape1} /><div style={st.tape2} />
          <div style={st.logo}>
            DEAD<span style={{ color: YELLOW }}>/</span>HUNGRY
            <span style={st.sub}>A Cookbook Zine</span>
          </div>
        </div>

        <input
          style={st.input}
          type="text"
          placeholder="USERNAME"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          autoCapitalize="none"
          required
        />
        <input
          style={st.input}
          type="password"
          placeholder="PASSWORD"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {error && <div style={st.error}>✕ {error.toUpperCase()}</div>}
        <button style={{ ...st.button, opacity: loading ? 0.6 : 1 }} type="submit" disabled={loading}>
          {loading ? "..." : "ENTER THE KITCHEN"}
        </button>
      </form>
    </div>
  )
}

// st needs a better name
const st = {
  container: {
    position: "fixed", inset: 0, zIndex: 300,
    background: BLACK_92, display: "flex",
    alignItems: "center", justifyContent: "center", padding: "1.5rem",
    fontFamily: "'Barlow Condensed',sans-serif",
  },
  form: {
    width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", gap: 14,
    background: GREY_0D, border: `2px solid ${GREY_1A}`, padding: "2.25rem 1.75rem",
    position: "relative",
  },
  close: {
    position: "absolute", top: 10, right: 10, width: 30, height: 30,
    display: "flex", alignItems: "center", justifyContent: "center",
    border: `1.5px solid ${GREY_33}`, color: GREY_88, cursor: "pointer",
    background: BLACK,
  },
  logoWrap: { position: "relative", marginBottom: ".75rem", alignSelf: "center" },
  tape1: { position: "absolute", top: -22, left: 4, width: 60, height: 16, background: YELLOW, opacity: .85, transform: "rotate(-2deg)" },
  tape2: { position: "absolute", top: -24, right: 8, width: 40, height: 14, background: PINK, opacity: .75, transform: "rotate(2.5deg)" },
  logo: {
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 34, letterSpacing: 2,
    lineHeight: 1, color: CREAM, textAlign: "center",
  },
  sub: {
    display: "block", fontSize: 9, fontFamily: "'Barlow Condensed',sans-serif",
    fontWeight: 700, letterSpacing: 5, color: GREY_55, textTransform: "uppercase", marginTop: 3,
  },
  input: {
    background: GREY_14, border: `1.5px solid ${GREY_22}`, outline: "none",
    color: CREAM, fontFamily: "'Barlow Condensed',sans-serif", fontSize: 15,
    letterSpacing: 1, padding: "11px 12px",
  },
  error: {
    color: RED, fontFamily: "'Bebas Neue',sans-serif", fontSize: 12,
    letterSpacing: 1.5,
  },
  button: {
    background: YELLOW, border: "none", color: BLACK, cursor: "pointer",
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 2,
    padding: "12px", marginTop: 4,
  },
}
