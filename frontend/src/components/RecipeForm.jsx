import { useState } from "react"
import { S } from "../styles.js"
import IconPicker from "./IconPicker.jsx"

export default function RecipeForm({ initial, tags, onSave, onClose }) {
  const blank = { icon:"ti-bowl", title:"", desc:"", tags:[], ingredients:[["",""],["",""]], steps:["",""] }
  const [form, setForm] = useState(initial ? {
    ...initial, tags:[...(initial.tags||[])],
    ingredients:(initial.ingredients||[]).map(x=>[...x]),
    steps:[...(initial.steps||[])],
  } : blank)

  const set = (k,v) => setForm(f=>({...f,[k]:v}))
  const setIng = (i,j,v) => { const ing=form.ingredients.map(x=>[...x]); ing[i][j]=v; set("ingredients",ing) }
  const addIng  = () => set("ingredients",[...form.ingredients,["",""]])
  const rmIng   = (i) => set("ingredients",form.ingredients.filter((_,j)=>j!==i))
  const setStep = (i,v) => { const s=[...form.steps]; s[i]=v; set("steps",s) }
  const addStep = () => set("steps",[...form.steps,""])
  const rmStep  = (i) => set("steps",form.steps.filter((_,j)=>j!==i))
  const toggleTag = (t) => set("tags", form.tags.includes(t) ? form.tags.filter(x=>x!==t) : [...form.tags,t])

  const submit = () => {
    if (!form.title.trim()) return
    onSave({
      ...form, title:form.title.trim(), desc:(form.desc||"").trim(),
      ingredients:form.ingredients.filter(([n])=>n.trim()),
      steps:form.steps.filter(s=>s.trim()),
      featured:initial?.featured||false, personal:true,
    })
  }

  const hoverYellow = e => { e.currentTarget.style.borderColor="#F5E642"; e.currentTarget.style.color="#F5E642" }
  const unhoverYellow = e => { e.currentTarget.style.borderColor="#222"; e.currentTarget.style.color="#444" }
  const hoverPink = e => e.currentTarget.style.color="#FF2D78"
  const unhoverPink = e => e.currentTarget.style.color="#333"

  return (
    <>
      <div style={S.formHeader}>
        <div
          style={{...S.panelClose, position:"relative", top:"auto", right:"auto"}}
          onClick={onClose}
          onMouseEnter={e=>e.currentTarget.style.borderColor="#FF2D78"}
          onMouseLeave={e=>e.currentTarget.style.borderColor="#333"}
        >
          <i className="ti ti-x" style={{fontSize:18}}/>
        </div>
        <div style={S.formTitle}>{initial?"// EDIT RECIPE":"// NEW RECIPE"}</div>
      </div>

      <div style={S.formBody}>
        <div style={S.lbl}>ICON</div>
        <IconPicker value={form.icon} onChange={v=>set("icon",v)}/>

        <div style={S.lbl}>RECIPE NAME *</div>
        <input style={S.inp} value={form.title} onChange={e=>set("title",e.target.value)} placeholder="CALL IT SOMETHING LOUD..."
          onFocus={e=>e.currentTarget.style.borderColor="#F5E642"} onBlur={e=>e.currentTarget.style.borderColor="#222"}/>

        <div style={S.lbl}>DESCRIPTION</div>
        <textarea style={S.ta} value={form.desc} onChange={e=>set("desc",e.target.value)} placeholder="What's the vibe?"
          onFocus={e=>e.currentTarget.style.borderColor="#F5E642"} onBlur={e=>e.currentTarget.style.borderColor="#222"}/>

        <div style={S.lbl}>TAGS <span style={{color:"#444",fontSize:10,letterSpacing:1}}>SELECT ALL THAT APPLY</span></div>
        <div style={S.tagsPicker}>
          {tags.map(t=>(
            <div key={t} style={S.tpTag(form.tags.includes(t))} onClick={()=>toggleTag(t)}>{t}</div>
          ))}
          {!tags.length && <span style={{color:"#444",fontSize:12}}>Add tags via Manage Tags in the sidebar</span>}
        </div>

        <div style={{...S.sectionH, marginTop:"2rem"}}>// INGREDIENTS</div>
        {form.ingredients.map(([name,amt],i)=>(
          <div key={i} style={S.ingRow}>
            <input style={S.ingInpName} value={name} onChange={e=>setIng(i,0,e.target.value)} placeholder={`Ingredient ${i+1}`}/>
            <input style={S.ingInpAmt} value={amt} onChange={e=>setIng(i,1,e.target.value)} placeholder="AMT"/>
            <button style={S.rmBtn} onClick={()=>rmIng(i)} onMouseEnter={hoverPink} onMouseLeave={unhoverPink}>✕</button>
          </div>
        ))}
        <button style={S.addRowBtn} onClick={addIng} onMouseEnter={hoverYellow} onMouseLeave={unhoverYellow}>+ ADD INGREDIENT</button>

        <div style={{...S.sectionH, marginTop:"2rem"}}>// STEPS</div>
        {form.steps.map((step,i)=>(
          <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:10}}>
            <div style={{...S.stepNum,marginTop:0,flexShrink:0}}>{String(i+1).padStart(2,"0")}</div>
            <textarea style={S.stepInp} value={step} onChange={e=>setStep(i,e.target.value)} placeholder={`Step ${i+1}...`}/>
            <button style={{...S.rmBtn,marginTop:10}} onClick={()=>rmStep(i)} onMouseEnter={hoverPink} onMouseLeave={unhoverPink}>✕</button>
          </div>
        ))}
        <button style={S.addRowBtn} onClick={addStep} onMouseEnter={hoverYellow} onMouseLeave={unhoverYellow}>+ ADD STEP</button>

        <button style={S.publishBtn} onClick={submit}
          onMouseEnter={e=>e.currentTarget.style.opacity=".82"}
          onMouseLeave={e=>e.currentTarget.style.opacity="1"}
        >{initial?"SAVE CHANGES":"PUBLISH TO ZINE ›"}</button>
        <div style={{height:48}}/>
      </div>
    </>
  )
}
