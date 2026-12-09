import { useState } from "react"

export default function Login({ onSuccess, onClose }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")
  const [loading, setLoading]   = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const res = await fetch("/api/auth/login", {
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
            onMouseEnter={e => e.currentTarget.style.borderColor = "#F5E642"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#333"}>
            <i className="ti ti-x" style={{ fontSize: 16 }} />
          </div>
        )}
        <div style={st.logoWrap}>
          <div style={st.tape1} /><div style={st.tape2} />
          <div style={st.logo}>
            DEAD<span style={{ color: "#F5E642" }}>/</span>HUNGRY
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

const st = {
  container: {
    position: "fixed", inset: 0, zIndex: 300,
    background: "rgba(10,10,10,.92)", display: "flex",
    alignItems: "center", justifyContent: "center", padding: "1.5rem",
    fontFamily: "'Barlow Condensed',sans-serif",
  },
  form: {
    width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", gap: 14,
    background: "#0D0D0D", border: "2px solid #1A1A1A", padding: "2.25rem 1.75rem",
    position: "relative",
  },
  close: {
    position: "absolute", top: 10, right: 10, width: 30, height: 30,
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "1.5px solid #333", color: "#888", cursor: "pointer",
    background: "#0A0A0A",
  },
  logoWrap: { position: "relative", marginBottom: ".75rem", alignSelf: "center" },
  tape1: { position: "absolute", top: -22, left: 4, width: 60, height: 16, background: "#F5E642", opacity: .85, transform: "rotate(-2deg)" },
  tape2: { position: "absolute", top: -24, right: 8, width: 40, height: 14, background: "#FF2D78", opacity: .75, transform: "rotate(2.5deg)" },
  logo: {
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 34, letterSpacing: 2,
    lineHeight: 1, color: "#F0EDE6", textAlign: "center",
  },
  sub: {
    display: "block", fontSize: 9, fontFamily: "'Barlow Condensed',sans-serif",
    fontWeight: 700, letterSpacing: 5, color: "#555", textTransform: "uppercase", marginTop: 3,
  },
  input: {
    background: "#141414", border: "1.5px solid #222", outline: "none",
    color: "#F0EDE6", fontFamily: "'Barlow Condensed',sans-serif", fontSize: 15,
    letterSpacing: 1, padding: "11px 12px",
  },
  error: {
    color: "#FF5555", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12,
    letterSpacing: 1.5,
  },
  button: {
    background: "#F5E642", border: "none", color: "#0A0A0A", cursor: "pointer",
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 2,
    padding: "12px", marginTop: 4,
  },
}
