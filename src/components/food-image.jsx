import { IconifyIcon } from "./icon-picker.jsx"
import { CREAM } from "../styles.js"

export default function FoodImage({ recipe, iconSize = 56 }) {
  if (recipe.image)
    return (
      <img
        src={recipe.image}
        alt={recipe.title}
        loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 2 }}
      />
    )

  return (
    <IconifyIcon
      icon={recipe.icon}
      size={iconSize}
      color={CREAM}
      style={{ position: "relative", zIndex: 1 }}
    />
  )
}
