import { S } from "../styles.js"
import { IconifyIcon } from "./IconPicker.jsx"
import { getBg } from "../constants.js"

export default function RecipeDetail({ recipe: r, isFav, onClose, onFav, onEdit, onDelete, canEdit = true }) {
  return (
    <>
      {/* Hero */}
      <div style={{ ...S.detailHero, background: getBg(r.id) }}>
        <div style={S.hatch}/>
        <div
          style={S.favBtn(isFav)}
          onClick={onFav}
          onMouseEnter={e => e.currentTarget.style.borderColor="#FF2D78"}
          onMouseLeave={e => e.currentTarget.style.borderColor = isFav ? "#FF2D78" : "#333"}
        >
          <i className="ti ti-heart" style={{fontSize:18}}/>
        </div>
        <div
          style={S.panelClose}
          onClick={onClose}
          onMouseEnter={e => e.currentTarget.style.borderColor="#F5E642"}
          onMouseLeave={e => e.currentTarget.style.borderColor="#333"}
        >
          <i className="ti ti-x" style={{fontSize:18}}/>
        </div>
        <IconifyIcon icon={r.icon} size={110} color="#F0EDE6" style={{position:"relative",zIndex:1}}/>
        <div style={S.heroLabel}>{r.tags?.[0]||"RECIPE"}</div>
      </div>

      {/* Content */}
      <div style={S.detailContent}>
        <div style={S.detailTitle}>{r.title.toUpperCase()}</div>
        {r.desc && <div style={S.detailDesc}>{r.desc}</div>}

        {r.tags?.length > 0 && (
          <div style={S.detailTags}>
            {r.tags.map(t => <span key={t} style={S.detailTag}>{t}</span>)}
          </div>
        )}

        {r.ingredients?.length > 0 && (
          <>
            <div style={S.sectionH}>// INGREDIENTS</div>
            <ul style={S.ingList}>
              {r.ingredients.map(([name, amt], i) => (
                <li key={i} style={{...S.ingItem, borderBottom: i===r.ingredients.length-1 ? "none" : "1px solid #141414"}}>
                  <span>{name}</span>
                  <span style={S.ingAmt}>{amt}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {r.steps?.length > 0 && (
          <>
            <div style={S.sectionH}>// METHOD</div>
            <ol style={S.stepList}>
              {r.steps.map((step, i) => (
                <li key={i} style={S.stepItem}>
                  <div style={S.stepNum}>{String(i+1).padStart(2,"0")}</div>
                  <div style={S.stepText}>{step}</div>
                </li>
              ))}
            </ol>
          </>
        )}

        {canEdit && <div style={S.actionRow}>
          <button style={S.editBtn} onClick={onEdit}
            onMouseEnter={e=>{e.currentTarget.style.background="#F5E642";e.currentTarget.style.color="#0A0A0A"}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="#F5E642"}}
          >✎ EDIT</button>
          <button style={S.deleteBtn} onClick={() => onDelete(r.id)}
            onMouseEnter={e=>{e.currentTarget.style.background="#FF2D78";e.currentTarget.style.color="#fff"}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="#FF2D78"}}
          >✕ DELETE</button>
        </div>}
      </div>
    </>
  )
}
