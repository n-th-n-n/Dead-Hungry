import { useState } from "react"
import { S, BLACK, GREY_22, GREY_33, GREY_44, GREY_66, PINK, RED, YELLOW } from "../styles.js"
import IconPicker from "./icon-picker.jsx"
import { UPLOAD_API } from "../../lib/api.ts"

export default function RecipeForm({ initial, tags, onSave, onClose }) {
  const blank = { icon: "tabler:bowl", title: "", desc: "", tags: [], ingredients: [["", ""], ["", ""]], steps: ["", ""], image: "" }
  const [form, setForm] = useState(initial ? {
    ...initial, tags: [...(initial.tags || [])],
    ingredients: (initial.ingredients || []).map(x => [...x]),
    steps: [...(initial.steps || [])],
  } : blank)
  const [uploading, setUploading] = useState(false)
  const [upErr, setUpErr] = useState("")

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const onPhoto = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = "" // let the same file be picked again later
    if (!file) return
    setUpErr(""); setUploading(true)
    try {
      const res = await fetch(UPLOAD_API, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": file.type },
        body: file,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || "Upload failed")
      set("image", data.url)
    } catch (err) {
      setUpErr(err.message || "Upload failed")
    } finally {
      setUploading(false)
    }
  }
  const setIng = (i, j, v) => { const ing = form.ingredients.map(x => [...x]); ing[i][j] = v; set("ingredients", ing) }
  const addIng = () => set("ingredients", [...form.ingredients, ["", ""]])
  const rmIng = (i) => set("ingredients", form.ingredients.filter((_, j) => j !== i))
  const setStep = (i, v) => { const s = [...form.steps]; s[i] = v; set("steps", s) }
  const addStep = () => set("steps", [...form.steps, ""])
  const rmStep = (i) => set("steps", form.steps.filter((_, j) => j !== i))
  const toggleTag = (t) => set("tags", form.tags.includes(t) ? form.tags.filter(x => x !== t) : [...form.tags, t])

  const submit = () => {
    if (!form.title.trim()) return
    onSave({
      ...form, title: form.title.trim(), desc: (form.desc || "").trim(),
      ingredients: form.ingredients.filter(([n]) => n.trim()),
      steps: form.steps.filter(s => s.trim()),
      featured: initial?.featured || false, personal: true,
    })
  }

  const hoverYellow = e => { e.currentTarget.style.borderColor = YELLOW; e.currentTarget.style.color = YELLOW }
  const unhoverYellow = e => { e.currentTarget.style.borderColor = GREY_22; e.currentTarget.style.color = GREY_44 }
  const hoverPink = e => e.currentTarget.style.color = PINK
  const unhoverPink = e => e.currentTarget.style.color = GREY_33

  return (
    <>
      <div style={S.formHeader}>
        <div
          style={{ ...S.panelClose, position: "relative", top: "auto", right: "auto" }}
          onClick={onClose}
          onMouseEnter={e => e.currentTarget.style.borderColor = PINK}
          onMouseLeave={e => e.currentTarget.style.borderColor = GREY_33}
        >
          <i className="ti ti-x" style={{ fontSize: 18 }} />
        </div>
        <div style={S.formTitle}>{initial ? "// EDIT RECIPE" : "// NEW RECIPE"}</div>
      </div>

      <div style={S.formBody}>
        <div style={S.lbl}>ICON</div>
        <IconPicker value={form.icon} onChange={v => set("icon", v)} />

        <div style={S.lbl}>PHOTO <span style={{ color: GREY_44, fontSize: 10, letterSpacing: 1 }}>OPTIONAL — FALLS BACK TO THE ICON</span></div>
        {form.image ? (
          <div style={{ position: "relative", marginBottom: 6 }}>
            <img src={form.image} alt="" style={{ width: "100%", maxHeight: 220, objectFit: "cover", border: `1.5px solid ${GREY_22}`, display: "block" }} />
            <button
              style={{ position: "absolute", top: 8, right: 8, background: BLACK, border: `1.5px solid ${PINK}`, color: PINK, fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5, padding: "4px 10px", cursor: "pointer" }}
              onClick={() => set("image", "")}>✕ REMOVE</button>
          </div>
        ) : (
          <label style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, border: `1.5px dashed ${GREY_33}`, color: uploading ? YELLOW : GREY_66, fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1.5, padding: "18px", cursor: uploading ? "default" : "pointer" }}>
            <i className="ti ti-camera" style={{ fontSize: 18 }} />{uploading ? "UPLOADING..." : "ADD / TAKE A PHOTO"}
            <input type="file" accept="image/*" capture="environment" disabled={uploading} onChange={onPhoto} style={{ display: "none" }} />
          </label>
        )}
        {upErr && <div style={{ color: RED, fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1.5, marginTop: 6 }}>✕ {upErr.toUpperCase()}</div>}

        <div style={S.lbl}>RECIPE NAME *</div>
        <input style={S.inp} value={form.title} onChange={e => set("title", e.target.value)} placeholder="CALL IT SOMETHING LOUD..."
          onFocus={e => e.currentTarget.style.borderColor = YELLOW} onBlur={e => e.currentTarget.style.borderColor = GREY_22} />

        <div style={S.lbl}>DESCRIPTION</div>
        <textarea style={S.ta} value={form.desc} onChange={e => set("desc", e.target.value)} placeholder="What's the vibe?"
          onFocus={e => e.currentTarget.style.borderColor = YELLOW} onBlur={e => e.currentTarget.style.borderColor = GREY_22} />

        <div style={S.lbl}>TAGS <span style={{ color: GREY_44, fontSize: 10, letterSpacing: 1 }}>SELECT ALL THAT APPLY</span></div>
        <div style={S.tagsPicker}>
          {tags.map(t => (
            <div key={t} style={S.tpTag(form.tags.includes(t))} onClick={() => toggleTag(t)}>{t}</div>
          ))}
          {!tags.length && <span style={{ color: GREY_44, fontSize: 12 }}>Add tags via Manage Tags in the sidebar</span>}
        </div>

        <div style={{ ...S.sectionH, marginTop: "2rem" }}>// INGREDIENTS</div>
        {form.ingredients.map(([name, amt], i) => (
          <div key={i} style={S.ingRow}>
            <input style={S.ingInpName} value={name} onChange={e => setIng(i, 0, e.target.value)} placeholder={`Ingredient ${i + 1}`} />
            <input style={S.ingInpAmt} value={amt} onChange={e => setIng(i, 1, e.target.value)} placeholder="AMT" />
            <button style={S.rmBtn} onClick={() => rmIng(i)} onMouseEnter={hoverPink} onMouseLeave={unhoverPink}>✕</button>
          </div>
        ))}
        <button style={S.addRowBtn} onClick={addIng} onMouseEnter={hoverYellow} onMouseLeave={unhoverYellow}>+ ADD INGREDIENT</button>

        <div style={{ ...S.sectionH, marginTop: "2rem" }}>// STEPS</div>
        {form.steps.map((step, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
            <div style={{ ...S.stepNum, marginTop: 0, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</div>
            <textarea style={S.stepInp} value={step} onChange={e => setStep(i, e.target.value)} placeholder={`Step ${i + 1}...`} />
            <button style={{ ...S.rmBtn, marginTop: 10 }} onClick={() => rmStep(i)} onMouseEnter={hoverPink} onMouseLeave={unhoverPink}>✕</button>
          </div>
        ))}
        <button style={S.addRowBtn} onClick={addStep} onMouseEnter={hoverYellow} onMouseLeave={unhoverYellow}>+ ADD STEP</button>

        <button style={S.publishBtn} onClick={submit}
          onMouseEnter={e => e.currentTarget.style.opacity = ".82"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >{initial ? "SAVE CHANGES" : "PUBLISH TO ZINE ›"}</button> {/*These strings should be pulled to the constants  */}
        <div style={{ height: 48 }} />
      </div>
    </>
  )
}
