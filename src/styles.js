// Every color the app uses. Import these instead of writing a color literal.

// Accents
export const YELLOW = "#F5E642"
export const PINK = "#FF2D78"
export const YELLOW_DARK = "#1A1200"

// Text
export const CREAM = "#F0EDE6"
export const CREAM_DIM = "#B8B2A8"
export const WHITE = "#fff"

// Status
export const GREEN = "#5EE05E"
export const RED = "#FF5555"

// Backgrounds and greys, darkest first (named by their hex value)
export const BLACK = "#0A0A0A"
export const GREY_0D = "#0D0D0D"
export const GREY_11 = "#111"
export const GREY_14 = "#141414"
export const GREY_1A = "#1A1A1A"
export const GREY_22 = "#222"
export const GREY_2A = "#2A2A2A"
export const GREY_33 = "#333"
export const GREY_44 = "#444"
export const GREY_55 = "#555"
export const GREY_66 = "#666"
export const GREY_77 = "#777"
export const GREY_88 = "#888"

// Overlays and shadows
export const BLACK_80 = "rgba(10,10,10,.8)"
export const BLACK_92 = "rgba(10,10,10,.92)"
export const BLACK_96 = "rgba(10,10,10,.96)"
export const SHADOW_08 = "rgba(0,0,0,.08)"
export const SHADOW_40 = "rgba(0,0,0,.4)"
export const SHADOW_50 = "rgba(0,0,0,.5)"
export const SHADOW_70 = "rgba(0,0,0,.7)"

// Recipe card backgrounds, picked by recipe id (getBg in constants.js).
export const BGS = [
  YELLOW_DARK, "#001A10", "#1A0010", "#001018",
  "#1A0A00", "#0A1A00", "#1A0000", "#0A001A",
]

export const S = {

  // ROOT — sidebar + main side by side, full width
  wrap: {
    display: "flex",
    minHeight: "100vh",
    width: "100%",
    fontFamily: "'Barlow Condensed', sans-serif",
    background: BLACK,
    color: CREAM,
    fontSize: 15,
  },

  // SIDEBAR — fixed, 240px
  sidebar: {
    width: 240,
    minWidth: 240,
    flexShrink: 0,
    background: GREY_0D,
    borderRight: `2px solid ${GREY_1A}`,
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    top: 0, left: 0, bottom: 0,
    zIndex: 10,
    overflowY: "auto",
  },
  sidebarLogo: { padding: "1.75rem 1.5rem 1.25rem", borderBottom: `2px solid ${GREY_1A}`, position: "relative" },
  tape1: { position:"absolute", top:-3, left:20, width:55, height:16, background:YELLOW, opacity:.85, transform:"rotate(-1.5deg)", pointerEvents:"none" },
  tape2: { position:"absolute", top:-4, right:30, width:38, height:14, background:PINK, opacity:.75, transform:"rotate(2deg)", pointerEvents:"none" },
  logoText: { fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:3, lineHeight:1, color:CREAM },
  logoSlash: { color:YELLOW },
  logoSub: { display:"block", fontSize:9, fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, letterSpacing:5, color:GREY_55, textTransform:"uppercase", marginTop:2 },
  sidebarNewBtn: {
    margin: "1rem 1.25rem .5rem",
    background: YELLOW, border: "none", color: BLACK,
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 15, letterSpacing: 2,
    padding: "11px 0", cursor: "pointer",
    width: "calc(100% - 2.5rem)",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
    transition: "opacity .15s",
  },
  sidebarSection: { padding: "1.25rem 1.5rem .5rem", fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 3, color: GREY_44 },
  sidebarTagList: { padding: "0 1rem", flex: 1 },
  sidebarTag: (a) => ({
    display: "flex", alignItems: "center", gap: 8,
    padding: "7px 12px", marginBottom: 2,
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 1.5,
    cursor: "pointer", userSelect: "none", transition: "all .12s",
    color: a ? YELLOW : GREY_66,
    background: a ? YELLOW_DARK : "transparent",
    borderLeft: a ? `2px solid ${YELLOW}` : "2px solid transparent",
  }),
  sidebarManageTag: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "12px 12px 7px", marginTop: 8,
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5,
    cursor: "pointer", userSelect: "none", transition: "all .12s",
    color: GREY_44, borderLeft: "2px solid transparent",
    borderTop: `1px dashed ${GREY_1A}`,
  },
  sidebarSync: {
    padding: "12px 1.5rem 0",
    marginTop: "auto",
    borderTop: `1px solid ${GREY_1A}`,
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
    background: BLACK_96,
    backdropFilter: "blur(8px)",
    borderBottom: `2px solid ${GREY_1A}`,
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
    color: CREAM,
    whiteSpace: "nowrap",
  },
  topbarRight: {
    display: "flex", alignItems: "center", gap: 12,
  },
  searchBar: {
    background: GREY_14, border: `1.5px solid ${GREY_22}`,
    padding: "0 14px", height: 40,
    display: "flex", alignItems: "center", gap: 10,
    width: 280, transition: "border-color .15s",
  },
  searchInput: {
    background: "none", border: "none", outline: "none",
    color: CREAM, fontFamily: "'Barlow Condensed',sans-serif",
    fontSize: 15, width: "100%", letterSpacing: .5,
  },
  topbarBtn: {
    background: YELLOW, border: "none", color: BLACK,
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
    border: `2px solid ${GREY_1A}`, background: GREY_11,
    cursor: "pointer", position: "relative",
    transition: "border-color .15s, transform .15s",
  },
  featImg: { height: 160, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" },
  tagStamp: {
    position: "absolute", top: 10, left: 10, zIndex: 2,
    background: YELLOW, color: BLACK,
    fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 1.5,
    padding: "3px 9px", transform: "rotate(-2deg)",
  },
  featBody: { padding: "12px 14px 16px" },
  featTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 19, letterSpacing: 1, color: CREAM, marginBottom: 8, lineHeight: 1.1 },
  featTags: { display: "flex", gap: 5, flexWrap: "wrap" },

  // SECTION HEADER
  sectionHeader: {
    display: "flex", alignItems: "baseline", justifyContent: "space-between",
    marginBottom: "1.25rem", paddingBottom: "0.75rem",
    borderBottom: `1px solid ${GREY_1A}`, width: "100%",
  },
  sectionTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 3, color: CREAM },
  sectionCount: { fontFamily: "'Barlow Condensed',sans-serif", fontSize: 13, color: GREY_55, letterSpacing: 1 },

  // GRID
  grid: { display: "grid", gap: 16, width: "100%" },
  card: {
    background: GREY_11, border: `1.5px solid ${GREY_1A}`,
    overflow: "hidden", cursor: "pointer", position: "relative",
    transition: "border-color .15s, transform .15s, box-shadow .15s",
  },
  cardImg: { height: 180, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" },
  cardBody: { padding: "12px 14px 14px" },
  cardTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: .8, color: CREAM, lineHeight: 1.2, marginBottom: 8 },
  cardTags: { display: "flex", gap: 4, flexWrap: "wrap" },
  hatch: { position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(-45deg,transparent,transparent 4px,${SHADOW_08} 4px,${SHADOW_08} 5px)`, pointerEvents: "none" },
  miniTag: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 9, letterSpacing: 1, padding: "2px 7px", border: `1px solid ${GREY_2A}`, color: GREY_66 },

  // DETAIL PANEL
  detailBackdrop: { position: "fixed", inset: 0, background: SHADOW_50, zIndex: 200, display: "flex", justifyContent: "flex-end" },
  detailPanel: {
    width: "min(560px, 90vw)", height: "100vh",
    background: GREY_0D, borderLeft: `2px solid ${YELLOW}`,
    display: "flex", flexDirection: "column", overflowY: "auto",
    animation: "slideIn .22s ease",
  },
  detailHero: {
    height: 240, display: "flex", alignItems: "center", justifyContent: "center",
    position: "relative", borderBottom: `2px solid ${GREY_1A}`,
    overflow: "hidden", flexShrink: 0,
  },
  heroLabel: { position: "absolute", bottom: 0, left: 0, background: PINK, fontFamily: "'Bebas Neue',sans-serif", fontSize: 11, letterSpacing: 2, color: CREAM, padding: "5px 16px" },
  panelClose: {
    position: "absolute", top: 14, right: 14,
    background: BLACK_80, border: `1.5px solid ${GREY_33}`,
    width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: CREAM, fontSize: 18, zIndex: 10, transition: "border-color .15s",
  },
  favBtn: (l) => ({
    position: "absolute", top: 14, left: 14,
    background: BLACK_80, border: l ? `1.5px solid ${PINK}` : `1.5px solid ${GREY_33}`,
    width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: l ? PINK : GREY_88, fontSize: 18, zIndex: 10, transition: "all .15s",
  }),
  detailContent: { padding: "1.75rem", flex: 1 },
  detailTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, letterSpacing: 2, color: CREAM, lineHeight: 1, marginBottom: 6 },
  detailDesc: { fontSize: 13, color: GREY_77, marginBottom: "1rem", fontFamily: "'Special Elite',cursive", lineHeight: 1.6 },
  detailTags: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: "1.75rem" },
  detailTag: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5, padding: "4px 12px", border: `1.5px solid ${GREY_1A}`, color: GREY_77 },
  sectionH: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 3, color: PINK, marginBottom: 12, paddingBottom: 6, borderBottom: `1px solid ${GREY_1A}` },
  ingList: { listStyle: "none", marginBottom: "1.75rem" },
  ingItem: { display: "flex", justifyContent: "space-between", padding: "8px 0", fontSize: 14, alignItems: "center" },
  ingAmt: { color: YELLOW, fontSize: 12, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: 1 },
  stepList: { listStyle: "none", marginBottom: "2rem" },
  stepItem: { display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" },
  stepNum: { minWidth: 28, height: 28, background: YELLOW, color: BLACK, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, flexShrink: 0 },
  stepText: { fontSize: 14, lineHeight: 1.7, color: CREAM_DIM, paddingTop: 4 },
  actionRow: { display: "flex", gap: 10, paddingTop: "1rem", borderTop: `1px solid ${GREY_1A}` },
  editBtn: { background: "transparent", border: `1.5px solid ${YELLOW}`, color: YELLOW, fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 24px", cursor: "pointer", transition: "all .15s" },
  deleteBtn: { background: "transparent", border: `1.5px solid ${PINK}`, color: PINK, fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 24px", cursor: "pointer", transition: "all .15s" },

  // FORM PANEL
  formBackdrop: { position: "fixed", inset: 0, background: SHADOW_50, zIndex: 300, display: "flex", justifyContent: "flex-end" },
  formPanel: {
    width: "min(600px, 90vw)", height: "100vh",
    background: GREY_0D, borderLeft: `2px solid ${PINK}`,
    display: "flex", flexDirection: "column", overflowY: "auto",
    animation: "slideIn .22s ease",
  },
  formHeader: { background: GREY_0D, borderBottom: `2px solid ${PINK}`, padding: "1.25rem 1.75rem", display: "flex", alignItems: "center", gap: 14, position: "sticky", top: 0, zIndex: 10, flexShrink: 0 },
  formTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 3, color: CREAM },
  formBody: { padding: "1.75rem", flex: 1 },
  lbl: { display: "block", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 2, color: GREY_66, marginBottom: 5, marginTop: 16 },
  inp: { width: "100%", background: GREY_14, border: `1.5px solid ${GREY_22}`, color: CREAM, fontFamily: "'Barlow Condensed',sans-serif", fontSize: 15, padding: "10px 13px", outline: "none", letterSpacing: .5 },
  ta: { width: "100%", background: GREY_14, border: `1.5px solid ${GREY_22}`, color: CREAM, fontFamily: "'Special Elite',cursive", fontSize: 13, padding: "10px 13px", outline: "none", resize: "vertical", minHeight: 80, lineHeight: 1.6 },
  sel: { width: "100%", background: GREY_14, border: `1.5px solid ${GREY_22}`, color: CREAM, fontFamily: "'Bebas Neue',sans-serif", fontSize: 15, letterSpacing: 1, padding: "10px 13px", outline: "none", cursor: "pointer" },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },

  // ICON PICKER
  iconPreviewBtn: { width: "100%", background: GREY_14, border: `1.5px solid ${GREY_22}`, color: CREAM, padding: "10px 13px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" },
  iconPanel: { background: GREY_14, border: `1.5px solid ${YELLOW}`, zIndex: 400 },
  iconSearchWrap: { padding: "9px 12px", borderBottom: `1px solid ${GREY_1A}`, display: "flex", alignItems: "center", gap: 8, background: GREY_14 },
  iconSearchInp: { background: "none", border: "none", outline: "none", color: CREAM, fontFamily: "'Barlow Condensed',sans-serif", fontSize: 14, width: "100%" },
  iconCatRow: { display: "flex", gap: 5, padding: "8px 12px", overflowX: "auto", borderBottom: `1px solid ${GREY_1A}`, scrollbarWidth: "none" },
  iconCatChip: (a) => ({ padding: "4px 11px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1, cursor: "pointer", border: a ? `1px solid ${YELLOW}` : `1px solid ${GREY_22}`, background: a ? YELLOW : "transparent", color: a ? BLACK : GREY_55, whiteSpace: "nowrap", flexShrink: 0, transition: "all .12s" }),
  iconGrid: { display: "grid", gridTemplateColumns: "repeat(9,1fr)", gap: 2, padding: 10, maxHeight: 260, overflowY: "auto" },
  iconCell: (sel) => ({ display: "flex", alignItems: "center", justifyContent: "center", height: 40, cursor: "pointer", border: sel ? `1px solid ${YELLOW}` : "1px solid transparent", background: sel ? YELLOW_DARK : "transparent", transition: "all .12s", borderRadius: 2 }),
  iconCount: { padding: "5px 12px 8px", fontSize: 10, color: GREY_44, fontFamily: "'Barlow Condensed',sans-serif", letterSpacing: 1, borderTop: `1px solid ${GREY_1A}` },

  // TAGS PICKER
  tagsPicker: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 },
  tpTag: (sel) => ({ padding: "5px 14px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5, cursor: "pointer", border: sel ? `1.5px solid ${YELLOW}` : `1.5px solid ${GREY_22}`, background: sel ? YELLOW_DARK : "transparent", color: sel ? YELLOW : GREY_55, transition: "all .12s", userSelect: "none" }),

  // ING / STEP ROWS
  ingRow: { display: "flex", gap: 8, marginBottom: 8, alignItems: "center" },
  ingInpName: { flex: 2, background: GREY_14, border: `1.5px solid ${GREY_22}`, color: CREAM, fontFamily: "'Barlow Condensed',sans-serif", fontSize: 14, padding: "8px 11px", outline: "none", minWidth: 0 },
  ingInpAmt: { flex: 1, background: GREY_14, border: `1.5px solid ${GREY_22}`, color: YELLOW, fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, padding: "8px 11px", outline: "none", minWidth: 0 },
  addRowBtn: { background: "transparent", border: `1.5px dashed ${GREY_22}`, color: GREY_44, fontFamily: "'Barlow Condensed',sans-serif", fontSize: 13, letterSpacing: 1, padding: "8px 13px", cursor: "pointer", width: "100%", marginTop: 6 },
  rmBtn: { background: "transparent", border: "none", color: GREY_33, cursor: "pointer", fontSize: 15, padding: "0 4px", flexShrink: 0 },
  stepInp: { flex: 1, background: GREY_14, border: `1.5px solid ${GREY_22}`, color: CREAM, fontFamily: "'Special Elite',cursive", fontSize: 13, padding: "8px 11px", outline: "none", resize: "vertical", minHeight: 52, lineHeight: 1.5 },
  publishBtn: { background: YELLOW, color: BLACK, fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 3, padding: "14px 28px", cursor: "pointer", border: "none", width: "100%", marginTop: "2rem" },

  // TAG MANAGER
  tmBackdrop: { position: "fixed", inset: 0, background: SHADOW_70, zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center" },
  tmModal: { background: GREY_14, border: `2px solid ${PINK}`, width: "100%", maxWidth: 520, padding: "2rem", maxHeight: "80vh", overflowY: "auto" },
  tmTitle: { fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 3, color: CREAM, marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" },
  manageTag: { display: "flex", alignItems: "center", gap: 8, border: `1px solid ${GREY_1A}`, padding: "6px 12px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 1.5, color: CREAM, marginBottom: 6 },
  newTagRow: { display: "flex", gap: 8, marginTop: "1rem" },
  newTagInp: { flex: 1, background: BLACK, border: `1.5px solid ${GREY_22}`, color: CREAM, fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 13px", outline: "none" },
  newTagBtn: { background: YELLOW, color: BLACK, border: "none", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, padding: "10px 20px", cursor: "pointer" },

  // EMPTY STATE
  emptyState: { padding: "5rem 2rem", textAlign: "center", gridColumn: "1/-1" },

  // MOBILE ICON BTN
  iconBtn: { background: "transparent", border: `1.5px solid ${GREY_44}`, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: CREAM, fontSize: 16, flexShrink: 0 },
}
