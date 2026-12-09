import { IconifyIcon } from "./icon-picker.jsx"

// Shows the recipe's own uploaded photo if it has one; otherwise the icon (the default).
// No stock/auto-fetched imagery — every image here is something the user added.
export default function FoodImage({ recipe, iconSize = 56 }) {
  if (recipe.image) {
    return (
      <img
        src={recipe.image}
        alt={recipe.title}
        loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 2 }}
      />
    )
  }
  return (
    <IconifyIcon
      icon={recipe.icon}
      size={iconSize}
      color="#F0EDE6"
      style={{ position: "relative", zIndex: 1 }}
    />
  )
}
