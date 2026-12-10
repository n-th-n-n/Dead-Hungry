import { S, BLACK, GREY_14, GREY_33, PINK, WHITE, YELLOW } from "../styles.js"
import FoodImage from "./food-image.jsx"
import { getBg } from "../constants.js"

export default function RecipeDetail({ recipe: r, onClose, onEdit, onDelete, canEdit = true }) {
  return (
    <>
      <div style={{ ...S.detailHero, background: getBg(r.id) }}>
        <div style={S.hatch} />
        <div
          style={S.panelClose}
          onClick={onClose}
          onMouseEnter={e => e.currentTarget.style.borderColor = YELLOW}
          onMouseLeave={e => e.currentTarget.style.borderColor = GREY_33}
        >
          <i className="ti ti-x" style={{ fontSize: 18 }} />
        </div>
        <FoodImage recipe={r} iconSize={110} />
        <div style={S.heroLabel}>{r.tags?.[0] || "RECIPE"}</div>
      </div>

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
                <li key={i} style={{ ...S.ingItem, borderBottom: i === r.ingredients.length - 1 ? "none" : `1px solid ${GREY_14}` }}>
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
                  <div style={S.stepNum}>{String(i + 1).padStart(2, "0")}</div>
                  <div style={S.stepText}>{step}</div>
                </li>
              ))}
            </ol>
          </>
        )}

        {canEdit && <div style={S.actionRow}>
          <button style={S.editBtn} onClick={onEdit}
            onMouseEnter={e => { e.currentTarget.style.background = YELLOW; e.currentTarget.style.color = BLACK }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = YELLOW }}
          >✎ EDIT</button>
          <button style={S.deleteBtn} onClick={() => onDelete(r.id)}
            onMouseEnter={e => { e.currentTarget.style.background = PINK; e.currentTarget.style.color = WHITE }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = PINK }}
          >✕ DELETE</button>
        </div>}
      </div>
    </>
  )
}
