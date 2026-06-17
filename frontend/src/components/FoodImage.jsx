import { useState, useEffect } from "react"
import { IconifyIcon } from "./IconPicker.jsx"

// In-memory cache: recipe title → image URL (or null if no match)
const cache = new Map()

export default function FoodImage({ recipe, iconSize = 56 }) {
  const [url, setUrl] = useState(cache.has(recipe.title) ? cache.get(recipe.title) : undefined)

  useEffect(() => {
    if (cache.has(recipe.title)) return
    const q = recipe.title.replace(/[^\w\s]/g, " ").split(/\s+/).slice(0, 2).join(" ").trim()
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(q)}`)
      .then(r => r.json())
      .then(d => {
        const img = d.meals?.[0]?.strMealThumb ?? null
        cache.set(recipe.title, img)
        setUrl(img)
      })
      .catch(() => {
        cache.set(recipe.title, null)
        setUrl(null)
      })
  }, [recipe.title])

  return (
    <>
      {/* Icon always renders as background while image loads / as fallback */}
      <IconifyIcon
        icon={recipe.icon}
        size={iconSize}
        color="#F0EDE6"
        style={{ position: "relative", zIndex: 1 }}
      />
      {/* Photo overlays on top once available */}
      {url && (
        <img
          src={`${url}/preview`}
          alt={recipe.title}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 2,
          }}
        />
      )}
    </>
  )
}
