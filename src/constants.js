import { BGS } from "./styles.js"

export const ICON_CATS = {
  "Food & Drink": [
    "ti-meat","ti-fish","tabler:egg","ti-bread","ti-cookie","ti-pizza","ti-burger-2",
    "tabler:soup","ti-salad","ti-ice-cream","ti-cake","ti-apple","ti-carrot","ti-lemon",
    "ti-mushroom","ti-milk","ti-cheese","ti-coffee","ti-cup","ti-beer","ti-bottle",
    "ti-glass-full","ti-tools-kitchen","ti-tools-kitchen-2","ti-chef-hat","ti-grill",
    "ti-kettle","tabler:bowl","ti-mug","ti-microwave","ti-pepper","ti-candy",
  ],
  "Kitchen": [
    "ti-chef-hat","ti-tools-kitchen","ti-tools-kitchen-2","ti-kettle","ti-microwave",
    "ti-grill","tabler:bowl","ti-mug","ti-fridge","ti-blender","ti-scale","ti-clock",
    "ti-flame","ti-drop","ti-droplet","ti-thermometer","ti-clipboard-list",
    "ti-list","ti-checklist","ti-calendar","ti-hourglass",
  ],
  "Nature": [
    "ti-leaf","ti-flower","ti-plant","ti-trees","ti-sun","ti-moon","ti-snowflake",
    "ti-wind","ti-cloud","ti-rainbow","ti-mountain","ti-pepper","ti-seeding",
    "ti-garden-cart","ti-fish","ti-apple","ti-lemon","ti-carrot","ti-mushroom",
  ],
  "Mood & Style": [
    "ti-star","ti-heart","ti-flame","ti-bolt","ti-skull","ti-ghost",
    "ti-mood-happy","ti-mood-crazy-happy","ti-mood-wink","ti-mood-smile",
    "ti-crown","ti-trophy","ti-medal","ti-award","ti-sparkles","ti-confetti",
    "ti-rocket","ti-bomb","ti-devil","ti-alien",
  ],
  "Travel": [
    "ti-globe","ti-map","ti-map-pin","ti-plane","ti-car","ti-bicycle",
    "ti-bus","ti-ship","ti-umbrella","ti-backpack","ti-tent","ti-compass","ti-world",
  ],
  "Misc": [
    "ti-clock","ti-hourglass","ti-camera","ti-music","ti-headphones",
    "ti-book","ti-bookmark","ti-tag","ti-tags","ti-hash","ti-infinity",
    "ti-recycle","ti-help-circle","ti-info-circle","ti-percentage","ti-at",
  ],
}

export const ALL_ICONS = Object.values(ICON_CATS).flat()

export const DEFAULT_TAGS = [
  "BREAKFAST","LUNCH","DINNER","DESSERT","SNACK","DRINK",
  "SPICY","VEGAN","VEGETARIAN","QUICK","COMFORT","WEEKEND","HEALTHY","MEAL-PREP",
]

export const getBg  = (id) => BGS[id % BGS.length]
export const nextId = (recipes) => recipes.length ? Math.max(...recipes.map(r => r.id)) + 1 : 1

export const SEED_RECIPES = [
  {
    id: 1,
    icon: "tabler:egg",
    title: "Buttermilk Pancakes",
    tags: ["BREAKFAST","QUICK"],
    desc: "Example recipe — shows the styling. Open it and hit DELETE when you're ready.",
    ingredients: [
      ["All-purpose flour","1½ cups"],
      ["Buttermilk","1¼ cups"],
      ["Egg","1 large"],
      ["Butter, melted","2 tbsp"],
      ["Baking powder","1 tsp"],
      ["Salt","¼ tsp"],
      ["Vanilla extract","1 tsp"],
    ],
    steps: [
      "Whisk dry ingredients in a large bowl.",
      "Whisk wet ingredients in another bowl.",
      "Combine gently — lumps are fine, don't overmix.",
      "Cook ¼ cup portions on a buttered pan until bubbles form, flip, 1 min more.",
    ],
    personal: true,
    featured: true,
  },
  {
    id: 2,
    icon: "tabler:soup",
    title: "Miso Ramen",
    tags: ["DINNER","COMFORT"],
    desc: "Example dinner recipe. Deep umami broth, silky noodles. Delete whenever.",
    ingredients: [
      ["Chicken broth","4 cups"],
      ["White miso paste","3 tbsp"],
      ["Soy sauce","2 tbsp"],
      ["Sesame oil","1 tbsp"],
      ["Ramen noodles","200g"],
      ["Eggs","2"],
      ["Green onion","2 stalks"],
    ],
    steps: [
      "Soft-boil eggs 7 min, transfer to ice bath, peel and halve.",
      "Bring broth to a simmer, whisk in miso paste and soy sauce.",
      "Cook noodles per package instructions, drain into bowls.",
      "Ladle hot broth over noodles, top with eggs and green onion.",
    ],
    personal: true,
    featured: true,
  },
]

// Iconify serves the icon picker's icons and search results.
export const ICONIFY_API = "https://api.iconify.design"

// The icon picker's preset searches; the first loads when it opens.
export const DEFAULT_SEARCHES = [
  { label: "Food", query: "food" },
  { label: "Drink", query: "drink" },
  { label: "Kitchen", query: "kitchen" },
  { label: "Vegetables", query: "vegetable" },
  { label: "Meat", query: "meat" },
  { label: "Dessert", query: "dessert" },
  { label: "Mood", query: "mood" },
  { label: "Fire", query: "fire" },
]
