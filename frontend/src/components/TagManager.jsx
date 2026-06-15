import { useState } from "react"
import { S } from "../styles.js"

export default function TagManager({ tags, onUpdate, onClose }) {
  const [newTag, setNewTag] = useState("")

  const add = () => {
    const v = newTag.trim().toUpperCase().replace(/[^A-Z0-9&\- ]/g,"")
    if (!v || tags.includes(v)) return
    onUpdate([...tags, v]); setNewTag("")
  }
  const remove = (t) => onUpdate(tags.filter(x=>x!==t))

  return (
    <div style={S.tmBackdrop} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
      <div style={S.tmModal}>
        <div style={S.tmTitle}>
          <span>// MANAGE TAGS</span>
          <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:20,cursor:"pointer",color:"#555"}} onClick={onClose}>✕</span>
        </div>

        <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:"1.5rem",minHeight:40}}>
          {tags.map(t=>(
            <div key={t} style={S.manageTag}>
              {t}
              <span
                style={{color:"#333",cursor:"pointer",fontSize:13,marginLeft:4,transition:"color .12s"}}
                onClick={()=>remove(t)}
                onMouseEnter={e=>e.target.style.color="#FF2D78"}
                onMouseLeave={e=>e.target.style.color="#333"}
              >✕</span>
            </div>
          ))}
          {!tags.length && <span style={{color:"#444",fontSize:13,fontFamily:"'Barlow Condensed',sans-serif",letterSpacing:1}}>NO TAGS YET</span>}
        </div>

        <div style={S.newTagRow}>
          <input
            style={S.newTagInp}
            value={newTag}
            onChange={e=>setNewTag(e.target.value)}
            placeholder="NEW TAG NAME"
            maxLength={20}
            onKeyDown={e=>e.key==="Enter"&&add()}
            onFocus={e=>e.currentTarget.style.borderColor="#F5E642"}
            onBlur={e=>e.currentTarget.style.borderColor="#222"}
          />
          <button style={S.newTagBtn} onClick={add}
            onMouseEnter={e=>e.currentTarget.style.opacity=".82"}
            onMouseLeave={e=>e.currentTarget.style.opacity="1"}
          >ADD</button>
        </div>
      </div>
    </div>
  )
}
