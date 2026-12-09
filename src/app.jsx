import { useState, useEffect, useCallback, useRef } from "react"
import { getBg, nextId, DEFAULT_TAGS } from "./constants.js"
import { S } from "./styles.js"
import RecipeDetail from "./components/recipe-detail.jsx"
import RecipeForm from "./components/recipe-form.jsx"
import FoodImage from "./components/food-image.jsx"
import Login from "./components/login.jsx"

const RECIPES_API = "/api/recipes" // Cloudflare Pages Function backed by D1 (forge-db)
// The list's version as loaded; a save sends it back so it can't overwrite newer changes.
const VERSION_HEADER = "X-Recipes-Version"

function Icon({ name, style }) {
  return <i className={`ti ti-${name}`} style={{ fontSize:18, ...style }} aria-hidden="true" />
}
function MiniTag({ label }) {
  return <span style={S.miniTag}>{label}</span>
}

if (!document.getElementById("dh-anim")) {
  const el = document.createElement("style")
  el.id = "dh-anim"
  el.textContent = `
    @keyframes slideIn { from { transform:translateX(100%);opacity:0 } to { transform:translateX(0);opacity:1 } }
    @keyframes slideUp  { from { transform:translateY(100%);opacity:0 } to { transform:translateY(0);opacity:1 } }
    *::-webkit-scrollbar { width:5px;height:5px }
    *::-webkit-scrollbar-track { background:#0A0A0A }
    *::-webkit-scrollbar-thumb { background:#2A2A2A }
  `
  document.head.appendChild(el)
}

function Cookbook({ user, canEdit: loggedIn, onLogout, onLoginClick, onSessionExpired }) {
  const [recipes, setRecipes]       = useState([])
  // Editing stays off until the list has loaded: every save replaces the whole cookbook,
  // so saving on top of a list that never arrived would wipe it.
  const [loaded, setLoaded]         = useState(false)
  const versionRef                  = useRef(null)
  const canEdit                     = loggedIn && loaded
  const [activeTag, setActiveTag]   = useState("ALL")
  const [searchQ, setSearchQ]       = useState("")
  const [detail, setDetail]         = useState(null)
  const [showForm, setShowForm]     = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [syncStatus, setSyncStatus] = useState("idle")
  const [isMobile, setIsMobile]     = useState(false)
  const [cols, setCols]             = useState(3)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setIsMobile(w < 768)
      setCols(w >= 1600 ? 5 : w >= 1300 ? 4 : w >= 900 ? 3 : 2)
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const loadRecipes = useCallback(() => {
    setSyncStatus("syncing")
    return fetch(RECIPES_API, { credentials: "same-origin", cache: "no-store" })
      .then(async r => {
        if (!r.ok) throw new Error(r.status)
        const data = await r.json()
        const version = r.headers.get(VERSION_HEADER)
        if (!Array.isArray(data) || !version) throw new Error("unexpected response")
        versionRef.current = version
        setRecipes(data)
        setLoaded(true)
        setSyncStatus("idle")
      })
      .catch(() => { versionRef.current = null; setLoaded(false); setSyncStatus("error") })
  }, [])

  useEffect(() => { loadRecipes() }, [loadRecipes])

  // Saves go out one at a time. Each save is the whole list, so while one is in flight only
  // the newest list waiting matters; it is sent with the version the previous save returned,
  // instead of the stale one (which would 409 against this tab's own save).
  const pendingRef  = useRef(null)  // newest list not yet sent
  const inFlightRef = useRef(false)

  const flushSaves = useCallback(async () => {
    if (inFlightRef.current) return
    inFlightRef.current = true
    try {
      while (pendingRef.current && versionRef.current) {
        const list = pendingRef.current
        pendingRef.current = null
        setSyncStatus("syncing")
        let res
        try {
          res = await fetch(RECIPES_API, {
            method: "POST",
            credentials: "same-origin", // send the dh_session cookie so the write is authorized
            headers: { "Content-Type": "application/json", [VERSION_HEADER]: versionRef.current },
            body: JSON.stringify(list),
          })
        } catch { setSyncStatus("error"); return }
        if (res.status === 409) {
          // Saved from another tab or device since this page loaded: don't overwrite it, and
          // drop anything queued behind it, which was built on the same stale list.
          pendingRef.current = null
          window.alert("Not saved: the cookbook changed somewhere else since this page loaded it. Loading the latest version now; make your change again.")
          await loadRecipes()
          return
        }
        if (res.status === 401) {
          // Session expired: keep the change, ask for a login, and send it once logged in again.
          pendingRef.current = pendingRef.current ?? list
          setSyncStatus("expired")
          onSessionExpired()
          return
        }
        if (!res.ok) { setSyncStatus("error"); return }
        versionRef.current = res.headers.get(VERSION_HEADER) || versionRef.current
      }
      setSyncStatus("saved"); setTimeout(() => setSyncStatus(s => s === "saved" ? "idle" : s), 2000)
    } finally {
      inFlightRef.current = false
    }
  }, [loadRecipes, onSessionExpired])

  const saveRecipes = useCallback((updated) => {
    if (!versionRef.current) return // never save over a list that didn't load
    setRecipes(updated)
    pendingRef.current = updated
    flushSaves()
  }, [flushSaves])

  // Back from an expired session: send the change that was waiting for the login.
  useEffect(() => { if (loggedIn && pendingRef.current) flushSaves() }, [loggedIn, flushSaves])

  const handleSave = (data) => {
    saveRecipes(editTarget ? recipes.map(r => r.id===editTarget.id ? {...data,id:r.id} : r) : [...recipes,{...data,id:nextId(recipes)}])
    setShowForm(false); setEditTarget(null)
  }
  const handleDelete = (id) => {
    // The server refuses an empty cookbook (so a broken page can't wipe it), so say so up front.
    if (recipes.length <= 1) { window.alert("Can't delete the last recipe: the cookbook can't be empty. Add another recipe first."); return }
    const title = recipes.find(r => r.id===id)?.title || "this recipe"
    if (!window.confirm(`Delete "${title}"? This can't be undone.`)) return
    saveRecipes(recipes.filter(r => r.id!==id)); setDetail(null); setActiveTag("ALL"); setSearchQ("")
  }
  const openNew  = () => { setEditTarget(null); setShowForm(true); setMobileMenuOpen(false) }
  const openEdit = (r) => { setDetail(null); setEditTarget(r); setShowForm(true) }

  // Available tags are derived from the recipes themselves (owner-set content), not stored locally.
  const allTags = [...new Set(recipes.flatMap(r => r.tags || []))]

  const filtered = recipes.filter(r => {
    const matchTag = activeTag==="ALL" || r.tags?.includes(activeTag)
    const q = searchQ.toLowerCase()
    const matchQ = !searchQ
      || r.title.toLowerCase().includes(q)
      || (r.desc||"").toLowerCase().includes(q)
      || (r.tags||[]).some(t => t.toLowerCase().includes(q)) // search by tag
    return matchTag && matchQ
  })
  const featured = recipes.filter(r => r.featured && !searchQ && (activeTag==="ALL" || r.tags?.includes(activeTag)))

  const syncColor = { saved:"#5EE05E", error:"#FF5555", expired:"#FF5555", syncing:"#F5E642", idle:"#F5E642" }[syncStatus] || "#F5E642"
  const syncLabel = { saved:"✔ SAVED", error:"✕ OFFLINE", expired:"✕ NOT SAVED", syncing:"↑ SYNCING", idle:"● LIVE" }[syncStatus]

  // ── MOBILE LAYOUT ──────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <div style={{ background:"#0A0A0A", minHeight:"100vh", fontFamily:"'Barlow Condensed',sans-serif", color:"#F0EDE6", fontSize:14 }}>

        {/* Mobile header */}
        <div style={{ background:"#0D0D0D", borderBottom:"3px solid #F5E642", padding:"1rem 1.25rem .875rem", position:"sticky", top:0, zIndex:20 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:".875rem", position:"relative" }}>
            <div style={{ position:"absolute", top:-16, left:20, width:55, height:15, background:"#F5E642", opacity:.85, transform:"rotate(-1.5deg)", pointerEvents:"none" }}/>
            <div style={{ position:"absolute", top:-17, right:36, width:38, height:13, background:"#FF2D78", opacity:.75, transform:"rotate(2deg)", pointerEvents:"none" }}/>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, letterSpacing:2, lineHeight:1, color:"#F0EDE6" }}>
              DEAD<span style={{ color:"#F5E642" }}>/</span>HUNGRY
              <span style={{ display:"block", fontSize:9, fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, letterSpacing:5, color:"#555", textTransform:"uppercase", marginTop:1 }}>A Cookbook Zine</span>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {canEdit && <div style={S.iconBtn} onClick={openNew}><Icon name="plus"/></div>}
              {canEdit
                ? <div style={S.iconBtn} onClick={onLogout} title="Log out"><Icon name="logout"/></div>
                : <div style={S.iconBtn} onClick={onLoginClick} title="Log in"><Icon name="login"/></div>}
              <div style={S.iconBtn} onClick={() => setMobileMenuOpen(o => !o)}><Icon name="menu-2"/></div>
            </div>
          </div>
          <div style={{ background:"#141414", border:"1.5px solid #222", padding:"0 12px", height:38, display:"flex", alignItems:"center", gap:8 }}>
            <Icon name="search" style={{ fontSize:16, color:"#555" }}/>
            <input style={{ background:"none", border:"none", outline:"none", color:"#F0EDE6", fontFamily:"'Barlow Condensed',sans-serif", fontSize:15, width:"100%", letterSpacing:.5 }}
              value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="SEARCH THE ZINE..."/>
            {searchQ && <span style={{ cursor:"pointer", color:"#555", fontSize:13 }} onClick={()=>setSearchQ("")}>✕</span>}
          </div>
        </div>

        {/* Mobile slide-down tag menu */}
        {mobileMenuOpen && (
          <div style={{ background:"#0D0D0D", borderBottom:"2px solid #1A1A1A", padding:"1rem 1.25rem", zIndex:19 }}>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:3, color:"#444", marginBottom:8 }}>FILTER BY TAG</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:"1rem" }}>
              {["ALL",...allTags].map(t => (
                <div key={t} style={{ padding:"4px 12px", fontFamily:"'Bebas Neue',sans-serif", fontSize:12, letterSpacing:1.5, cursor:"pointer", border: activeTag===t ? "1.5px solid #F5E642" : "1.5px solid #333", background: activeTag===t ? "#F5E642" : "transparent", color: activeTag===t ? "#0A0A0A" : "#888", userSelect:"none" }}
                  onClick={() => { setActiveTag(t); setMobileMenuOpen(false) }}>{t}</div>
              ))}
            </div>
          </div>
        )}


        {/* Mobile featured */}
        {featured.length > 0 && (
          <>
            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:3, color:"#F0EDE6", padding:"1.25rem 1.25rem .625rem" }}>// FEATURED</div>
            <div style={{ display:"flex", gap:12, overflowX:"auto", padding:"0 1.25rem 1rem", scrollbarWidth:"none" }}>
              {featured.map(r => (
                <div key={r.id} style={{ minWidth:190, border:"2px solid #1A1A1A", overflow:"hidden", background:"#111", cursor:"pointer", flexShrink:0, position:"relative", transition:"border-color .15s" }}
                  onClick={() => setDetail(r)}>
                  <div style={{ height:105, display:"flex", alignItems:"center", justifyContent:"center", background:getBg(r.id), position:"relative", overflow:"hidden" }}>
                    <div style={S.hatch}/>
                    <div style={{ position:"absolute", top:8, left:8, background:"#F5E642", color:"#0A0A0A", fontFamily:"'Bebas Neue',sans-serif", fontSize:10, letterSpacing:1.5, padding:"2px 7px", zIndex:3, transform:"rotate(-2deg)" }}>{r.tags?.[0]||"RECIPE"}</div>
                    <FoodImage recipe={r} iconSize={52}/>
                  </div>
                  <div style={{ padding:"8px 10px 10px" }}>
                    <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:1, color:"#F0EDE6", marginBottom:4 }}>{r.title.toUpperCase()}</div>
                    <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>{r.tags?.map(t=><MiniTag key={t} label={t}/>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Mobile grid */}
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:3, color:"#F0EDE6", padding:"1rem 1.25rem .625rem", display:"flex", justifyContent:"space-between", alignItems:"baseline" }}>
          <span>// ALL RECIPES</span>
          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:12, color:"#555", letterSpacing:1 }}>{filtered.length} RECIPES</span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, padding:"0 1.25rem 6rem" }}>
          {filtered.map(r => (
            <div key={r.id} style={{ background:"#111", border:"1.5px solid #1A1A1A", overflow:"hidden", cursor:"pointer", position:"relative", transition:"border-color .15s" }}
              onClick={() => setDetail(r)}>
              <div style={{ height:100, display:"flex", alignItems:"center", justifyContent:"center", background:getBg(r.id), position:"relative", overflow:"hidden" }}>
                <div style={S.hatch}/>
                <FoodImage recipe={r} iconSize={42}/>
              </div>
              <div style={{ padding:"8px 10px 10px" }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:13, letterSpacing:.8, color:"#F0EDE6", lineHeight:1.15, marginBottom:5 }}>{r.title.toUpperCase()}</div>
                <div style={{ display:"flex", gap:3, flexWrap:"wrap" }}>{r.tags?.map(t=><MiniTag key={t} label={t}/>)}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile bottom nav */}
        <div style={{ position:"fixed", bottom:0, left:0, right:0, background:"#0A0A0A", borderTop:"2px solid #F5E642", padding:"8px 0 6px", display:"flex", justifyContent:"space-around", zIndex:10 }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2, cursor:"pointer", color:"#F5E642", fontSize:9, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", fontFamily:"'Barlow Condensed',sans-serif" }}>
            <Icon name="home-2" style={{ fontSize:20 }}/>Home
          </div>
          <div style={{ display: canEdit ? "flex" : "none", flexDirection:"column", alignItems:"center", gap:2, cursor:"pointer", color:"#888", fontSize:9, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", fontFamily:"'Barlow Condensed',sans-serif" }}
            onClick={openNew}>
            <Icon name="plus" style={{ fontSize:20 }}/>New
          </div>
        </div>

        {/* Mobile detail — full screen slide up */}
        {detail && (
          <div style={{ position:"fixed", inset:0, background:"#0A0A0A", zIndex:100, overflowY:"auto", animation:"slideUp .22s ease" }}>
            <div style={{ height:200, display:"flex", alignItems:"center", justifyContent:"center", background:getBg(detail.id), position:"relative", borderBottom:"3px solid #F5E642", overflow:"hidden" }}>
              <div style={S.hatch}/>
              <div style={{ position:"absolute", top:12, left:12, background:"#0A0A0A", border:"1.5px solid #F5E642", width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#F5E642", zIndex:10 }} onClick={()=>setDetail(null)}>
                <Icon name="arrow-left" style={{ fontSize:18 }}/>
              </div>
              <FoodImage recipe={detail} iconSize={88}/>
              <div style={{ position:"absolute", bottom:0, left:0, background:"#FF2D78", fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:2, color:"#F0EDE6", padding:"4px 12px" }}>{detail.tags?.[0]||"RECIPE"}</div>
            </div>
            <div style={{ padding:"1.25rem 1.25rem 5rem" }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:30, letterSpacing:2, color:"#F0EDE6", lineHeight:1, marginBottom:4 }}>{detail.title.toUpperCase()}</div>
              {detail.desc && <div style={{ fontSize:12, color:"#777", marginBottom:".75rem", fontFamily:"'Special Elite',cursive", lineHeight:1.6 }}>{detail.desc}</div>}
              {detail.tags?.length>0 && <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:"1.25rem" }}>{detail.tags.map(t=><span key={t} style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, letterSpacing:1.5, padding:"3px 10px", border:"1.5px solid #1A1A1A", color:"#777" }}>{t}</span>)}</div>}
              {detail.ingredients?.length>0 && (<><div style={S.sectionH}>// INGREDIENTS</div><ul style={S.ingList}>{detail.ingredients.map(([name,amt],i)=>(<li key={i} style={{...S.ingItem,borderBottom:i===detail.ingredients.length-1?"none":"1px solid #141414"}}><span>{name}</span><span style={S.ingAmt}>{amt}</span></li>))}</ul></>)}
              {detail.steps?.length>0 && (<><div style={S.sectionH}>// METHOD</div><ol style={S.stepList}>{detail.steps.map((step,i)=>(<li key={i} style={S.stepItem}><div style={S.stepNum}>{String(i+1).padStart(2,"00")}</div><div style={S.stepText}>{step}</div></li>))}</ol></>)}
              {canEdit && (
                <div style={S.actionRow}>
                  <button style={S.editBtn} onClick={()=>openEdit(detail)}>✎ EDIT</button>
                  <button style={S.deleteBtn} onClick={()=>handleDelete(detail.id)}>✕ DELETE</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile form — full screen slide up */}
        {showForm && (
          <div style={{ position:"fixed", inset:0, background:"#0A0A0A", zIndex:200, overflowY:"auto", animation:"slideUp .22s ease" }}>
            <RecipeForm initial={editTarget} tags={DEFAULT_TAGS} onSave={handleSave} onClose={()=>{setShowForm(false);setEditTarget(null)}}/>
          </div>
        )}

      </div>
    )
  }

  // ── DESKTOP LAYOUT ─────────────────────────────────────────────────────────
  return (
    <div style={S.wrap}>

      {/* Sidebar */}
      <aside style={S.sidebar}>
        <div style={S.sidebarLogo}>
          <div style={S.tape1}/><div style={S.tape2}/>
          <div style={S.logoText}>
            DEAD<span style={S.logoSlash}>/</span>HUNGRY
            <span style={S.logoSub}>A Cookbook Zine</span>
          </div>
        </div>

        <button style={{...S.sidebarNewBtn, display: canEdit ? "flex" : "none"}} onClick={openNew}
          onMouseEnter={e=>e.currentTarget.style.opacity=".82"}
          onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
          <Icon name="plus" style={{fontSize:16,color:"#0A0A0A"}}/> NEW RECIPE
        </button>

        <div style={S.sidebarSection}>FILTER BY TAG</div>
        <div style={S.sidebarTagList}>
          {["ALL",...allTags].map(t => (
            <div key={t} style={S.sidebarTag(activeTag===t)} onClick={()=>setActiveTag(t)}
              onMouseEnter={e=>{ if(activeTag!==t) e.currentTarget.style.color="#F0EDE6" }}
              onMouseLeave={e=>{ if(activeTag!==t) e.currentTarget.style.color="#666" }}>
              <Icon name="tag" style={{fontSize:11,color:activeTag===t?"#F5E642":"#444"}}/>{t}
            </div>
          ))}
        </div>

        <div style={S.sidebarSync}>
          <div style={{color:syncColor,fontFamily:"'Bebas Neue',sans-serif",fontSize:11,letterSpacing:2}}>{syncLabel}</div>
          {syncStatus==="error" && <div style={{color:"#444",fontSize:10,marginTop:2}}>Couldn’t reach the server</div>}
          {syncStatus==="expired" && <div style={{color:"#444",fontSize:10,marginTop:2}}>Logged out. Log in again to save your change</div>}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:10,paddingTop:10,borderTop:"1px solid #1A1A1A"}}>
            {canEdit ? (
              <>
                <span style={{color:"#666",fontFamily:"'Bebas Neue',sans-serif",fontSize:11,letterSpacing:1.5}}>
                  <Icon name="user" style={{fontSize:11,color:"#444",marginRight:5}}/>{(user||"").toUpperCase()}
                </span>
                <span style={{color:"#666",fontFamily:"'Bebas Neue',sans-serif",fontSize:11,letterSpacing:1.5,cursor:"pointer"}} onClick={onLogout}
                  onMouseEnter={e=>e.currentTarget.style.color="#FF2D78"} onMouseLeave={e=>e.currentTarget.style.color="#666"}>
                  LOG OUT <Icon name="logout" style={{fontSize:11,color:"inherit"}}/>
                </span>
              </>
            ) : (
              <span style={{color:"#666",fontFamily:"'Bebas Neue',sans-serif",fontSize:11,letterSpacing:1.5,cursor:"pointer"}} onClick={onLoginClick}
                onMouseEnter={e=>e.currentTarget.style.color="#F5E642"} onMouseLeave={e=>e.currentTarget.style.color="#666"}>
                <Icon name="login" style={{fontSize:11,color:"inherit",marginRight:5}}/>LOG IN TO EDIT
              </span>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={S.main}>
        <div style={S.topbar}>
          <div style={S.topbarTitle}>{activeTag==="ALL" ? "ALL RECIPES" : activeTag}</div>
          <div style={S.topbarRight}>
            <div style={S.searchBar}
              onFocus={e=>e.currentTarget.style.borderColor="#F5E642"}
              onBlur={e=>e.currentTarget.style.borderColor="#222"}>
              <Icon name="search" style={{fontSize:16,color:"#555",flexShrink:0}}/>
              <input style={S.searchInput} value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="Search recipes..."/>
              {searchQ && <span style={{cursor:"pointer",color:"#555",fontSize:13,flexShrink:0}} onClick={()=>setSearchQ("")}>✕</span>}
            </div>
            <button style={{...S.topbarBtn, display: canEdit ? "flex" : "none"}} onClick={openNew}
              onMouseEnter={e=>e.currentTarget.style.opacity=".82"}
              onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
              <Icon name="plus" style={{fontSize:15,color:"#0A0A0A"}}/> NEW RECIPE
            </button>
          </div>
        </div>

        <div style={S.content}>
          {featured.length > 0 && (
            <>
              <div style={S.sectionHeader}><span style={S.sectionTitle}>// FEATURED</span></div>
              <div style={{...S.featuredRow,marginBottom:"2.5rem"}}>
                {featured.map(r => (
                  <div key={r.id} style={S.featCard} onClick={()=>setDetail(r)}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="#F5E642";e.currentTarget.style.transform="translateY(-3px)"}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="#1A1A1A";e.currentTarget.style.transform=""}}>
                    <div style={{...S.featImg,background:getBg(r.id)}}>
                      <div style={S.hatch}/><div style={S.tagStamp}>{r.tags?.[0]||"RECIPE"}</div>
                      <FoodImage recipe={r} iconSize={72}/>
                    </div>
                    <div style={S.featBody}>
                      <div style={S.featTitle}>{r.title.toUpperCase()}</div>
                      <div style={S.featTags}>{r.tags?.map(t=><MiniTag key={t} label={t}/>)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div style={S.sectionHeader}>
            <span style={S.sectionTitle}>// ALL RECIPES</span>
            <span style={S.sectionCount}>{filtered.length} RECIPE{filtered.length!==1?"S":""}</span>
          </div>

          {filtered.length===0 ? (
            <div style={S.emptyState}>
              <div style={{fontSize:56,marginBottom:16}}>☠️</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:2,color:"#333",marginBottom:12}}>NOTHING HERE</div>
              <button style={{...S.publishBtn,width:"auto",padding:"12px 32px",marginTop:0}} onClick={openNew}>+ ADD A RECIPE</button>
            </div>
          ) : (
            <div style={{...S.grid,gridTemplateColumns:`repeat(${cols},1fr)`}}>
              {filtered.map(r => (
                <div key={r.id} style={S.card} onClick={()=>setDetail(r)}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="#FF2D78";e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.4)"}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="#1A1A1A";e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
                  <div style={{...S.cardImg,background:getBg(r.id)}}>
                    <div style={S.hatch}/>
                    <FoodImage recipe={r} iconSize={56}/>
                  </div>
                  <div style={S.cardBody}>
                    <div style={S.cardTitle}>{r.title.toUpperCase()}</div>
                    <div style={S.cardTags}>{r.tags?.map(t=><MiniTag key={t} label={t}/>)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Detail panel */}
      {detail && (
        <div style={S.detailBackdrop} onClick={e=>{if(e.target===e.currentTarget)setDetail(null)}}>
          <div style={S.detailPanel}>
            <RecipeDetail recipe={detail} onClose={()=>setDetail(null)} onEdit={()=>openEdit(detail)} onDelete={handleDelete} canEdit={canEdit}/>
          </div>
        </div>
      )}

      {/* Form panel */}
      {showForm && canEdit && (
        <div style={S.formBackdrop} onClick={e=>{if(e.target===e.currentTarget){setShowForm(false);setEditTarget(null)}}}>
          <div style={S.formPanel}>
            <RecipeForm initial={editTarget} tags={DEFAULT_TAGS} onSave={handleSave} onClose={()=>{setShowForm(false);setEditTarget(null)}}/>
          </div>
        </div>
      )}

    </div>
  )
}

// ── Public read, login-gated editing ─────────────────────────────────────────────
// Everyone can view the cookbook. Logging in only unlocks add/edit/delete; the login
// form is an optional overlay, not a gate.
export default function App() {
  const [user, setUser]           = useState(null) // null = anonymous (read-only)
  const [showLogin, setShowLogin] = useState(false)

  useEffect(() => {
    // Restore an existing session if present; failure just means anonymous/read-only.
    fetch("/api/auth/me", { credentials: "same-origin" })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => setUser(d.username))
      .catch(() => {})
  }, [])

  // A save got 401 (the 1-day session ran out): drop to read-only and ask for a login.
  const handleSessionExpired = useCallback(() => { setUser(null); setShowLogin(true) }, [])

  const handleLogout = async () => {
    try { await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }) } catch {}
    setUser(null)
  }

  return (
    <>
      <Cookbook
        user={user}
        canEdit={!!user}
        onLogout={handleLogout}
        onLoginClick={() => setShowLogin(true)}
        onSessionExpired={handleSessionExpired}
      />
      {showLogin && (
        <Login
          onSuccess={(u) => { setUser(u); setShowLogin(false) }}
          onClose={() => setShowLogin(false)}
        />
      )}
    </>
  )
}
