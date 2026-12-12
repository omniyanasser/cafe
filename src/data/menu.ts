/* Nova Café menu.
   Names and prices are copied exactly from "dooh menu final.pdf".
   Each category becomes one plate on the hero carousel and one section in the
   menu below it. `image` is the file name in /public/menu (without .jpg). */

export type Item = { name: string; price: number };
export type Group = { title?: string; items: Item[] };
export type Garnish =
  | "bean" | "ice" | "strawberry" | "lemon" | "anise"
  | "blueberry" | "sugar" | "leaf" | "chocolate" | "tomato";

export type Category = {
  id: string;
  /** Section heading as it appears in the menu. */
  title: string;
  /** Two short lines shown on the hero. */
  heroLines: [string, string];
  image: string;
  /** Little props scattered around the hero copy for this category. */
  garnish: Garnish;
  /** Light background tint for the hero + darker ink for text on it. */
  bg: string;
  ink: string;
  groups: Group[];
};

const i = (name: string, price: number): Item => ({ name, price });

export const CAFE = {
  name: "Nova Café",
  city: "10th of Ramadan City",
  cityAr: "العاشر من رمضان",
  phone: "01014009981",
  /** WhatsApp number that receives orders (country code, no + or spaces). */
  phoneIntl: "201014009981",
  currency: "EGP",
  /** Number of tables customers can pick from at checkout. */
  tables: 20,
};

export const MENU: Category[] = [
  {
    id: "hot-coffee",
    garnish: "bean",
    title: "Hot Coffee",
    heroLines: ["HOT", "COFFEE"],
    image: "hot-coffee",
    bg: "#EBD5C3",
    ink: "#5A2E1E",
    groups: [
      {
        title: "Espresso Bar",
        items: [
          i("Latte", 100),
          i("Cappuccino", 95),
          i("Flat White", 95),
          i("Cortado", 85),
          i("Picollo", 85),
          i("Caramel Macchiato", 125),
          i("Spanish Latte", 125),
          i("Pistachio Latte", 145),
          i("White Mocha", 115),
          i("Dark Mocha", 115),
          i("Macchiato", 85),
          i("Salted Caramel", 120),
          i("Americano", 80),
          i("Espresso Double", 75),
          i("Espresso Single", 65),
        ],
      },
      {
        title: "Frappe",
        items: [
          i("Frappe Caramel", 135),
          i("Frappe White Mocha", 135),
          i("Frappe Dark Mocha", 135),
          i("Frappe Vanilla", 135),
          i("Frappe Hazelnut", 135),
          i("Frappe Pistachio", 145),
          i("Frappe Classic", 115),
          i("Frappe Spanish", 135),
        ],
      },
    ],
  },
  {
    id: "iced-coffee",
    garnish: "ice",
    title: "Iced Coffee",
    heroLines: ["ICED", "COFFEE"],
    image: "iced-coffee",
    bg: "#E6DCCD",
    ink: "#4A3324",
    groups: [
      {
        title: "Iced",
        items: [
          i("Ice Latte", 100),
          i("Ice White Mocha", 125),
          i("Ice Dark Mocha", 115),
          i("Ice Spanish Latte", 125),
          i("Ice Caramel Macchiato", 120),
          i("Ice Americano", 90),
        ],
      },
      {
        title: "Shaken",
        items: [
          i("Ice Shaken White Mocha", 135),
          i("Ice Shaken Salted Caramel", 130),
          i("Ice Shaken Dulce Du Lache", 130),
          i("Ice Shaken Salted Vanilla", 135),
          i("Ice Shaken Pistachio", 160),
        ],
      },
    ],
  },
  {
    id: "milkshakes",
    garnish: "strawberry",
    title: "Milk Shakes & Smoothies",
    heroLines: ["MILK SHAKES /", "SMOOTHIES"],
    image: "milk-shakes-smoothies",
    bg: "#F2D3D3",
    ink: "#6A2A35",
    groups: [
      {
        title: "Milk Shakes",
        items: [
          i("Milkshake Pistachio", 145),
          i("Milkshake Caramel", 115),
          i("Milkshake Strawberry_", 125),
          i("Milkshake Coconut", 115),
          i("Milkshake Vanilla", 120),
          i("Milkshake Cheesecake", 135),
          i("Milkshake Chocolate", 120),
          i("Milkshake Oreo", 135),
          i("Milkshake Blueberry", 115),
          i("Milkshake Louts", 140),
        ],
      },
      {
        title: "Smoothies",
        items: [i("Smoothie", 120), i("TROPICALSmoothie", 125)],
      },
    ],
  },
  {
    id: "soft-drinks",
    garnish: "lemon",
    title: "Soft Drinks",
    heroLines: ["SOFT", "DRINKS"],
    image: "soft-drinks",
    bg: "#F4E1B3",
    ink: "#6B4210",
    groups: [
      {
        items: [
          i("Sunshine", 120),
          i("Redbullmix", 160),
          i("redbull classic", 90),
          i("sparkling water", 25),
          i("power horse", 90),
          i("code red", 120),
        ],
      },
    ],
  },
  {
    id: "non-coffee",
    garnish: "anise",
    title: "Non Coffee",
    heroLines: ["NON", "COFFEE"],
    image: "non-coffee",
    bg: "#EDCDB9",
    ink: "#5B2C1C",
    groups: [
      {
        items: [
          i("Hot Chocolate", 100),
          i("Hot Cider", 80),
          i("Yansoun", 60),
          i("Tea", 60),
          i("Tea Latte", 70),
          i("Hot Chocolate Strawberry_", 110),
          i("Hot Sweet Potato", 100),
          i("Ice Tea", 100),
        ],
      },
    ],
  },
  {
    id: "only-in-here",
    garnish: "blueberry",
    title: "Only In Here",
    heroLines: ["ONLY IN", "HERE"],
    image: "blue-granite",
    bg: "#D5E2E2",
    ink: "#25444A",
    groups: [
      {
        title: "Signatures",
        items: [
          i("Shiny Cup", 125),
          i("Cloud Coffee", 115),
          i("Marshmallow Latte", 115),
          i("Light Splash", 105),
          i("Golden Brown", 120),
          i("Heat Slayer", 105),
          i("Nostalgia", 125),
          i("Rays Hunt", 125),
          i("Apple pie", 155),
          i("birthday cake", 155),
          i("banana bread", 155),
          i("strawberry rose", 155),
          i("blue granite", 125),
          i("dirty coffee", 155),
          i("pink lemonade", 120),
        ],
      },
      {
        title: "Filter Coffee",
        items: [i("v60", 215), i("ice v60", 215)],
      },
    ],
  },
  {
    id: "extra",
    garnish: "sugar",
    title: "Extra & Traditional Coffee",
    heroLines: ["EXTRA /", "TRADITIONAL"],
    image: "french-coffee",
    bg: "#EEDCBD",
    ink: "#5A3A1A",
    groups: [
      {
        title: "Traditional Coffee",
        items: [
          i("Turkish Coffee Single", 55),
          i("Turkish Coffee Double", 75),
          i("French Coffee", 80),
          i("Hazelnut Coffee", 80),
        ],
      },
      {
        title: "Extra",
        items: [
          i("Flavor", 35),
          i("Cann", 25),
          i("Shot", 40),
          i("Whipped Cream", 40),
          i("Almond Milk", 40),
          i("Coconut Milk", 40),
          i("Oat Milk", 40),
          i("Lactose Free", 40),
          i("Cup Of Ice", 10),
        ],
      },
    ],
  },
  {
    id: "matcha",
    garnish: "leaf",
    title: "Matcha & Fresh Juice",
    heroLines: ["MATCHA /", "FRESH JUICE"],
    image: "matcha",
    bg: "#DCE5C9",
    ink: "#34482A",
    groups: [
      {
        title: "Matcha",
        items: [
          i("Matcha Strawberry", 155),
          i("Matcha White Mocha", 155),
          i("Matcha Salted Caramel", 155),
          i("Matcha Spanish", 165),
          i("Matcha Classic", 125),
          i("Matcha Coconut", 155),
          i("mable matcha", 155),
        ],
      },
      {
        title: "Fresh Juice",
        items: [
          i("Mango Juice", 100),
          i("Strawberry Juice", 85),
          i("Lemon Juice", 65),
          i("orange juice", 75),
          i("watermelon", 85),
        ],
      },
    ],
  },
  {
    id: "desert",
    garnish: "chocolate",
    title: "Desserts",
    heroLines: ["SWEET", "DESSERTS"],
    image: "san-sebastian",
    bg: "#F1D2C6",
    ink: "#6B2C22",
    groups: [
      {
        items: [
          i("San Sebastian", 120),
          i("Chocolate Fudge", 120),
          i("Chocolate Cake Salted Caramel", 130),
          i("Hony Cake", 110),
          i("Chocolate Cake Coconut", 120),
          i("Red Velvet", 130),
          i("Cheesecake Blueberry_", 140),
          i("Cheesecake Louts", 140),
          i("Tiramisu", 125),
          i("Tiramisu Mango", 130),
          i("Muffin", 110),
          i("Mulfia", 130),
          i("English Cake", 60),
          i("Cookie Classic", 100),
          i("Cookie Dark", 100),
        ],
      },
    ],
  },
  {
    id: "sandwich",
    garnish: "tomato",
    title: "Sandwich & Meals",
    heroLines: ["SANDWICH /", "MEALS"],
    image: "turkeysandwich",
    bg: "#E7DFC6",
    ink: "#4A4224",
    groups: [
      {
        title: "Sandwiches",
        items: [
          i("TURKEYSANDWICH", 130),
          i("TURKEYLOBES SANDWICH", 150),
          i("ROAST BEEF SANDWICH", 140),
          i("TUNASANDWICH", 160),
        ],
      },
      {
        title: "Meals",
        items: [
          i("CHEESETRAY", 180),
          i("VEGGIE MEAL", 150),
          i("Granola", 140),
          i("Traditional Meal", 190),
          i("Sunrise Meal", 160),
        ],
      },
    ],
  },
];

/* ---------- photos ---------- */

/* Items that have no photo of their own borrow the closest one we have
   (file names in /public/menu). An item with its own photo always uses it;
   anything not listed here falls back to its category picture. */
export const PHOTO_FALLBACK: Record<string, string> = {
  // hot coffee
  "Pistachio Latte": "latte",
  "White Mocha": "latte",
  "Dark Mocha": "hot-coffee",
  Macchiato: "cortado",
  Americano: "hot-coffee",
  "Espresso Single": "espresso-double",
  "Frappe White Mocha": "frappe-caramel",
  "Frappe Dark Mocha": "frappe-caramel",
  "Frappe Vanilla": "frappe-caramel",
  "Frappe Hazelnut": "frappe-caramel",
  "Frappe Pistachio": "frappe-caramel",
  "Frappe Classic": "frappe-caramel",
  "Frappe Spanish": "frappe-caramel",
  // iced coffee
  "Ice White Mocha": "ice-latte",
  "Ice Dark Mocha": "iced-coffee",
  "Ice Spanish Latte": "ice-latte",
  "Ice Americano": "iced-coffee",
  "Ice Shaken White Mocha": "ice-shaken-dulce-du-lache",
  "Ice Shaken Salted Caramel": "ice-caramel-macchiato",
  "Ice Shaken Salted Vanilla": "ice-shaken-dulce-du-lache",
  // milk shakes
  "Milkshake Strawberry_": "milk-shakes-smoothies",
  "Milkshake Coconut": "milk-shakes-smoothies",
  "Milkshake Vanilla": "milkshake-caramel",
  "Milkshake Cheesecake": "milkshake-blueberry",
  "Milkshake Chocolate": "milkshake-caramel",
  "Milkshake Oreo": "milk-shakes-smoothies",
  "Milkshake Louts": "milkshake-caramel",
  // soft drinks
  Redbullmix: "code-red",
  "redbull classic": "soft-drinks",
  "sparkling water": "soft-drinks",
  "power horse": "soft-drinks",
  // non coffee
  "Hot Chocolate": "non-coffee",
  "Hot Cider": "tea",
  "Tea Latte": "tea",
  "Hot Chocolate Strawberry_": "non-coffee",
  "Hot Sweet Potato": "non-coffee",
  "Ice Tea": "tea",
  // only in here
  "Shiny Cup": "spanish-latte",
  "Cloud Coffee": "latte",
  "Marshmallow Latte": "cappuccino",
  "Light Splash": "ice-latte",
  "Golden Brown": "caramel-macchiato",
  "Heat Slayer": "iced-coffee",
  Nostalgia: "flat-white",
  "Rays Hunt": "ice-caramel-macchiato",
  "Apple pie": "salted-caramel",
  "birthday cake": "milk-shakes-smoothies",
  "banana bread": "milkshake-caramel",
  "strawberry rose": "milk-shakes-smoothies",
  "dirty coffee": "cortado",
  "pink lemonade": "sunshine",
  v60: "hot-coffee",
  "ice v60": "iced-coffee",
  // extra & traditional
  "Turkish Coffee Single": "espresso-double",
  "Turkish Coffee Double": "espresso-double",
  "Hazelnut Coffee": "french-coffee",
  Flavor: "salted-caramel",
  Cann: "soft-drinks",
  Shot: "espresso-double",
  "Whipped Cream": "frappe-caramel",
  "Almond Milk": "latte",
  "Coconut Milk": "latte",
  "Oat Milk": "latte",
  "Lactose Free": "latte",
  "Cup Of Ice": "iced-coffee",
  // matcha & juice
  "Matcha Strawberry": "matcha",
  "Matcha White Mocha": "matcha",
  "Matcha Salted Caramel": "matcha",
  "Matcha Spanish": "matcha",
  "Matcha Classic": "matcha",
  "Matcha Coconut": "matcha",
  "mable matcha": "matcha",
  "Strawberry Juice": "smoothie",
  "Lemon Juice": "sunshine",
  "orange juice": "mango-juice",
  watermelon: "tropicalsmoothie",
  // desserts
  "Chocolate Cake Salted Caramel": "chocolate-fudge",
  "Hony Cake": "san-sebastian",
  "Chocolate Cake Coconut": "chocolate-fudge",
  "Cheesecake Louts": "cheesecake-blueberry",
  "Tiramisu Mango": "tiramisu",
  Muffin: "cookie-dark",
  Mulfia: "tiramisu",
  "English Cake": "san-sebastian",
  "Cookie Classic": "cookie-dark",
  // sandwich & meals
  "TURKEYLOBES SANDWICH": "turkeysandwich",
  TUNASANDWICH: "roast-beef-sandwich",
  "Traditional Meal": "veggie-meal",
  "Sunrise Meal": "cheesetray",
};

/* ---------- display helpers ---------- */

/** File-name style key: "Cheesecake Blueberry_" -> "cheesecake-blueberry". */
export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/* Words glued together or obvious typos in the source file. The raw names
   above stay untouched; only the text people see is tidied. */
const DISPLAY_FIX: Record<string, string> = {
  TURKEYSANDWICH: "Turkey Sandwich",
  "TURKEYLOBES SANDWICH": "Turkey Lobes Sandwich",
  TUNASANDWICH: "Tuna Sandwich",
  CHEESETRAY: "Cheese Tray",
  TROPICALSmoothie: "Tropical Smoothie",
  Redbullmix: "Red Bull Mix",
  "redbull classic": "Red Bull Classic",
  "Milkshake Louts": "Milkshake Lotus",
  "Cheesecake Louts": "Cheesecake Lotus",
  "Hony Cake": "Honey Cake",
  Picollo: "Piccolo",
  "Ice Shaken Dulce Du Lache": "Ice Shaken Dulce de Leche",
  v60: "V60",
  "ice v60": "Ice V60",
};

export function displayName(raw: string): string {
  const fixed = DISPLAY_FIX[raw];
  if (fixed) return fixed;
  const clean = raw.replace(/_+$/, "").trim();
  // all-lowercase or ALL-CAPS -> Title Case
  if (clean === clean.toLowerCase() || clean === clean.toUpperCase()) {
    return clean.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
  }
  return clean;
}
