export const S = {

  // ROOT — sidebar + main side by side, full width
  wrap: {
    display: "flex",
    minHeight: "100vh",
    width: "100%",
    fontFamily: "'Barlow Condensed', sans-serif",
    background: "#0A0A0A",
    color: "#F0EDE6",
    fontSize: 15,
  },

  // SIDEBAR — fixed, 240px
  sidebar: {
    width: 240,
    minWidth: 240,
    flexShrink: 0,
    background: "#0D0D0D",
    borderRight: "2px solid #1A1A1A",
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    top: 0, left: 0, bottom: 0,
    zIndex: 10,
    overflowY: "auto",
  },
  sidebarLogo: { padding: "1.75rem 1.5rem 1.25rem", borderBottom: "2px solid #1A1A1A", position: "relative" },
  tape1: { position:"absolute", top:-3, left:20, width:55, height:16, background:"#F5E642", opacity:.85, transform:"rotate(-1.5deg)", pointerEvents:"none" },
  tape2: { position:"absolute", top:-4, right:30, width:38, height:14, background:"#FF2D78", opacity:.75, transform:"rotate(2deg)", pointerEvents:"none" },
  logoText: { fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:3, lineHeight:1, color:"#F0EDE6" },
  logoSlash: { color:"#F5E642" },
  logoSub: { display:"block", fontSize:9, fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, letterSpacing:5, color:"#555", textTransform:"uppercase", marginTop:2 },
  sidebarNewBtn: {
    margin: "1rem 1.25rem .5rem",
    background: "#F5E642", border: "none", color: "#0A0A0A",
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 15, letterSpacing: 2,
    padding: "11px 0", cursor: "pointer",
    width: "calc(100% - 2.5rem)",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
    transition: "opacity .15s",
  },
  sidebarSection: { padding: "1.25rem 1.5rem .5rem", fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 3, color: "#444" },
  sidebarTagList: { padding: "0 1rem", flex: 1 },
  sidebarTag: (a) => ({
    display: "flex", alignItems: "center", gap: 8,
    padding: "7px 12px", marginBottom: 2,
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 1.5,
    cursor: "pointer", userSelect: "none", transition: "all .12s",
    color: a ? "#F5E642" : "#666",
    background: a ? "#1A1200" : "transparent",
    borderLeft: a ? "2px solid #F5E642" : "2px solid transparent",
  }),
  sidebarManageTag: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "12px 12px 7px", marginTop: 8,
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5,
    cursor: "pointer", userSelect: "none", transition: "all .12s",
    color: "#444", borderLeft: "2px solid transparent",
    borderTop: "1px dashed #1A1A1A",
  },
  sidebarSync: {
    padding: "12px 1.5rem 0",
    marginTop: "auto",
    borderTop: "1px solid #1A1A1A",
    fontSize: 10,
    fontFamily: "'Barlow Condensed',sans-serif",
    letterSpacing: 1,
    paddingBottom: "1.5rem",
  },

  // MAIN — takes ALL remaining space after 240px sidebar
  main: {
    marginLeft: 240,
    flex: 1,
    width: "calc(100% - 240px)",
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    minWidth: 0,
  },

  // TOPBAR
  topbar: {
    position: "sticky", top: 0, zIndex: 9,
    background: "rgba(10,10,10,.96)",
    backdropFilter: "blur(8px)",
    borderBottom: "2px solid #1A1A1A",
    height: 64,
    padding: "0 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    width: "100%",
  },
  topbarTitle: {
    fontFamily: "'Bebas Neue',sans-serif",
    fontSize: 22, letterSpacing: 3,
    color: "#F0EDE6",
    whiteSpace: "nowrap",
  },
  topbarRight: {
    display: "flex", alignItems: "center", gap: 12,
  },
  searchBar: {
    background: "#141414", border: "1.5px solid #222",
    padding: "0 14px", height: 40,
    display: "flex", alignItems: "center", gap: 10,
    width: 280, transition: "border-color .15s",
  },
  searchInput: {
    background: "none", border: "none", outline: "none",
    color: "#F0EDE6", fontFamily: "'Barlow Condensed',sans-serif",
    fontSize: 15, width: "100%", letterSpacing: .5,
  },
  topbarBtn: {
    background: "#F5E642", border: "none", color: "#0A0A0A",
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2,
    padding: "0 20px", height: 40, cursor: "pointer",
    display: "flex", alignItems: "center", gap: 8,
    flexShrink: 0, transition: "opacity .15s",
  },

  // CONTENT
  content: { padding: "2rem", flex: 1, width: "100%" },

  // FEATURED
  featuredRow: { display: "flex", gap: 16, marginBottom: "2.5rem", overflowX: "auto", scrollbarWidth: "none" },
  featCard: {
    minWidth: 260, maxWidth: 300, flexShrink: 0,
    border: "2px solid #1A1A1A", background: "#111",
    cursor: "pointer", position: "relative",
    transition: "border-color .15s, transform .15s",
  },
  featImg: { height: 160, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" },
  tagStamp: {
    position: "absolute", top: 10, left: 10, zIndex: 2,
    background: "#F5E642", color: "#0A0A0A",
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 1.5,
    padding: "3px 9px", transform: "rotate(-2deg)",
  },
  featBody: { padding: "12px 14px 16px" },
  featTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 19, letterSpacing: 1, color: "#F0EDE6", marginBottom: 8, lineHeight: 1.1 },
  featTags: { display: "flex", gap: 5, flexWrap: "wrap" },

  // SECTION HEADER
  sectionHeader: {
    display: "flex", alignItems: "baseline", justifyContent: "space-between",
    marginBottom: "1.25rem", paddingBottom: "0.75rem",
    borderBottom: "1px solid #1A1A1A", width: "100%",
  },
  sectionTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 3, color: "#F0EDE6" },
  sectionCount: { fontFamily: "'Barlow Condensed',sans-serif", fontSize: 13, color: "#555", letterSpacing: 1 },

  // GRID
  grid: { display: "grid", gap: 16, width: "100%" },
  card: {
    background: "#111", border: "1.5px solid #1A1A1A",
    overflow: "hidden", cursor: "pointer", position: "relative",
    transition: "border-color .15s, transform .15s, box-shadow .15s",
  },
  cardImg: { height: 180, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" },
  cardBody: { padding: "12px 14px 14px" },
  cardTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: .8, color: "#F0EDE6", lineHeight: 1.2, marginBottom: 8 },
  cardTags: { display: "flex", gap: 4, flexWrap: "wrap" },
  hatch: { position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(-45deg,transparent,transparent 4px,rgba(0,0,0,.08) 4px,rgba(0,0,0,.08) 5px)", pointerEvents: "none" },
  miniTag: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 9, letterSpacing: 1, padding: "2px 7px", border: "1px solid #2A2A2A", color: "#666" },

  // DETAIL PANEL
  detailBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 200, display: "flex", justifyContent: "flex-end" },
  detailPanel: {
    width: "min(560px, 90vw)", height: "100vh",
    background: "#0D0D0D", borderLeft: "2px solid #F5E642",
    display: "flex", flexDirection: "column", overflowY: "auto",
    animation: "slideIn .22s ease",
  },
  detailHero: {
    height: 240, display: "flex", alignItems: "center", justifyContent: "center",
    position: "relative", borderBottom: "2px solid #1A1A1A",
    overflow: "hidden", flexShrink: 0,
  },
  heroLabel: { position: "absolute", bottom: 0, left: 0, background: "#FF2D78", fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 2, color: "#F0EDE6", padding: "5px 16px" },
  panelClose: {
    position: "absolute", top: 14, right: 14,
    background: "rgba(10,10,10,.8)", border: "1.5px solid #333",
    width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: "#F0EDE6", fontSize: 18, zIndex: 10, transition: "border-color .15s",
  },
  favBtn: (l) => ({
    position: "absolute", top: 14, left: 14,
    background: "rgba(10,10,10,.8)", border: l ? "1.5px solid #FF2D78" : "1.5px solid #333",
    width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: l ? "#FF2D78" : "#888", fontSize: 18, zIndex: 10, transition: "all .15s",
  }),
  detailContent: { padding: "1.75rem", flex: 1 },
  detailTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, letterSpacing: 2, color: "#F0EDE6", lineHeight: 1, marginBottom: 6 },
  detailDesc: { fontSize: 13, color: "#777", marginBottom: "1rem", fontFamily: "'Special Elite',cursive", lineHeight: 1.6 },
  detailTags: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: "1.75rem" },
  detailTag: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5, padding: "4px 12px", border: "1.5px solid #1A1A1A", color: "#777" },
  sectionH: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 3, color: "#FF2D78", marginBottom: 12, paddingBottom: 6, borderBottom: "1px solid #1A1A1A" },
  ingList: { listStyle: "none", marginBottom: "1.75rem" },
  ingItem: { display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 14, alignItems: "center" },
  ingAmt: { color: "#F5E642", fontSize: 12, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: 1 },
  stepList: { listStyle: "none", marginBottom: "2rem" },
  stepItem: { display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" },
  stepNum: { minWidth: 28, height: 28, background: "#F5E642", color: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, flexShrink: 0 },
  stepText: { fontSize: 14, lineHeight: 1.7, color: "#B8B2A8", paddingTop: 4 },
  actionRow: { display: "flex", gap: 10, paddingTop: "1rem", borderTop: "1px solid #1A1A1A" },
  editBtn: { background: "transparent", border: "1.5px solid #F5E642", color: "#F5E642", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 24px", cursor: "pointer", transition: "all .15s" },
  deleteBtn: { background: "transparent", border: "1.5px solid #FF2D78", color: "#FF2D78", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 24px", cursor: "pointer", transition: "all .15s" },

  // FORM PANEL
  formBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 300, display: "flex", justifyContent: "flex-end" },
  formPanel: {
    width: "min(600px, 90vw)", height: "100vh",
    background: "#0D0D0D", borderLeft: "2px solid #FF2D78",
    display: "flex", flexDirection: "column", overflowY: "auto",
    animation: "slideIn .22s ease",
  },
  formHeader: { background: "#0D0D0D", borderBottom: "2px solid #FF2D78", padding: "1.25rem 1.75rem", display: "flex", alignItems: "center", gap: 14, position: "sticky", top: 0, zIndex: 10, flexShrink: 0 },
  formTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 3, color: "#F0EDE6" },
  formBody: { padding: "1.75rem", flex: 1 },
  lbl: { display: "block", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 2, color: "#666", marginBottom: 5, marginTop: 16 },
  inp: { width: "100%", background: "#141414", border: "1.5px solid #222", color: "#F0EDE6", fontFamily: "'Barlow Condensed',sans-serif", fontSize: 15, padding: "10px 13px", outline: "none", letterSpacing: .5 },
  ta: { width: "100%", background: "#141414", border: "1.5px solid #222", color: "#F0EDE6", fontFamily: "'Special Elite',cursive", fontSize: 13, padding: "10px 13px", outline: "none", resize: "vertical", minHeight: 80, lineHeight: 1.6 },
  sel: { width: "100%", background: "#141414", border: "1.5px solid #222", color: "#F0EDE6", fontFamily: "'Bebas Neue',sans-serif", fontSize: 15, letterSpacing: 1, padding: "10px 13px", outline: "none", cursor: "pointer" },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },

  // ICON PICKER
  iconPreviewBtn: { width: "100%", background: "#141414", border: "1.5px solid #222", color: "#F0EDE6", padding: "10px 13px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" },
  iconPanel: { background: "#141414", border: "1.5px solid #F5E642", zIndex: 400 },
  iconSearchWrap: { padding: "9px 12px", borderBottom: "1px solid #1A1A1A", display: "flex", alignItems: "center", gap: 8, background: "#141414" },
  iconSearchInp: { background: "none", border: "none", outline: "none", color: "#F0EDE6", fontFamily: "'Barlow Condensed',sans-serif", fontSize: 14, width: "100%" },
  iconCatRow: { display: "flex", gap: 5, padding: "8px 12px", overflowX: "auto", borderBottom: "1px solid #1A1A1A", scrollbarWidth: "none" },
  iconCatChip: (a) => ({ padding: "4px 11px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1, cursor: "pointer", border: a ? "1px solid #F5E642" : "1px solid #222", background: a ? "#F5E642" : "transparent", color: a ? "#0A0A0A" : "#555", whiteSpace: "nowrap", flexShrink: 0, transition: "all .12s" }),
  iconGrid: { display: "grid", gridTemplateColumns: "repeat(9,1fr)", gap: 2, padding: 10, maxHeight: 260, overflowY: "auto" },
  iconCell: (sel) => ({ display: "flex", alignItems: "center", justifyContent: "center", height: 40, cursor: "pointer", border: sel ? "1px solid #F5E642" : "1px solid transparent", background: sel ? "#1A1200" : "transparent", transition: "all .12s", borderRadius: 2 }),
  iconCount: { padding: "5px 12px 8px", fontSize: 10, color: "#444", fontFamily: "'Barlow Condensed',sans-serif", letterSpacing: 1, borderTop: "1px solid #1A1A1A" },

  // TAGS PICKER
  tagsPicker: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 },
  tpTag: (sel) => ({ padding: "5px 14px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5, cursor: "pointer", border: sel ? "1.5px solid #F5E642" : "1.5px solid #222", background: sel ? "#1A1200" : "transparent", color: sel ? "#F5E642" : "#555", transition: "all .12s", userSelect: "none" }),

  // ING / STEP ROWS
  ingRow: { display: "flex", gap: 8, marginBottom: 8, alignItems: "center" },
  ingInpName: { flex: 2, background: "#141414", border: "1.5px solid #222", color: "#F0EDE6", fontFamily: "'Barlow Condensed',sans-serif", fontSize: 14, padding: "8px 11px", outline: "none", minWidth: 0 },
  ingInpAmt: { flex: 1, background: "#141414", border: "1.5px solid #222", color: "#F5E642", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, padding: "8px 11px", outline: "none", minWidth: 0 },
  addRowBtn: { background: "transparent", border: "1.5px dashed #222", color: "#444", fontFamily: "'Barlow Condensed',sans-serif", fontSize: 13, letterSpacing: 1, padding: "8px 13px", cursor: "pointer", width: "100%", marginTop: 6 },
  rmBtn: { background: "transparent", border: "none", color: "#333", cursor: "pointer", fontSize: 15, padding: "0 4px", flexShrink: 0 },
  stepInp: { flex: 1, background: "#141414", border: "1.5px solid #222", color: "#F0EDE6", fontFamily: "'Special Elite',cursive", fontSize: 13, padding: "8px 11px", outline: "none", resize: "vertical", minHeight: 52, lineHeight: 1.5 },
  publishBtn: { background: "#F5E642", color: "#0A0A0A", fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 3, padding: "14px 28px", cursor: "pointer", border: "none", width: "100%", marginTop: "2rem" },

  // TAG MANAGER
  tmBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center" },
  tmModal: { background: "#141414", border: "2px solid #FF2D78", width: "100%", maxWidth: 520, padding: "2rem", maxHeight: "80vh", overflowY: "auto" },
  tmTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 3, color: "#F0EDE6", marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" },
  manageTag: { display: "flex", alignItems: "center", gap: 8, border: "1px solid #1A1A1A", padding: "6px 12px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 1.5, color: "#F0EDE6", marginBottom: 6 },
  newTagRow: { display: "flex", gap: 8, marginTop: "1rem" },
  newTagInp: { flex: 1, background: "#0A0A0A", border: "1.5px solid #222", color: "#F0EDE6", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 13px", outline: "none" },
  newTagBtn: { background: "#F5E642", color: "#0A0A0A", border: "none", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 20px", cursor: "pointer" },

  // EMPTY STATE
  emptyState: { padding: "5rem 2rem", textAlign: "center", gridColumn: "1/-1" },

  // MOBILE ICON BTN
  iconBtn: { background: "transparent", border: "1.5px solid #444", width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#F0EDE6", fontSize: 16, flexShrink: 0 },
}
