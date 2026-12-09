// data.js - shared sample data and business-rule constants (loaded first on every page that needs it)
// R = last digit of roll number. CHANGE THIS ONE VALUE to your own roll-number digit.
const ROLL_LAST_DIGIT = 7;

const DISCOUNT_PERCENT = 5 + ROLL_LAST_DIGIT; // discount rate
const SERVICE_CHARGE = 100 + 20 * ROLL_LAST_DIGIT; // PKR handling fee per non-empty order
const MIN_ITEMS_FOR_DISCOUNT = 3; // distinct products needed for discount
const QUANTITY_CAP = 2 + ROLL_LAST_DIGIT; // compared with each product's stock
const MAX_COLLECTIBLE_UNITS = 4; // additional business rule (limited stock)

// Array of objects: one record per product (capacity = units in stock)
const products = [
  {
    id: "M01",
    name: "Aang Airbender Hoodie",
    category: "Apparel",
    price: 4500,
    capacity: 15,
    description: "Warm orange and yellow hoodie with the Air Nomad symbol.",
  },
  {
    id: "M02",
    name: "Fire Nation Crest T-Shirt",
    category: "Apparel",
    price: 2200,
    capacity: 30,
    description: "Soft cotton tee with the Fire Nation crest.",
  },
  {
    id: "M03",
    name: "Water Tribe Scarf",
    category: "Apparel",
    price: 1800,
    capacity: 12,
    description: "Blue knitted scarf with a wave pattern.",
  },
  {
    id: "M04",
    name: "Earth Kingdom Cap",
    category: "Apparel",
    price: 1500,
    capacity: 20,
    description: "Green adjustable cap with the Earth Kingdom emblem.",
  },
  {
    id: "M05",
    name: "Appa Plush Toy",
    category: "Collectibles",
    price: 3200,
    capacity: 10,
    description: "Extra-soft flying bison plush, 30 cm.",
  },
  {
    id: "M06",
    name: "Avatar State Figurine",
    category: "Collectibles",
    price: 5200,
    capacity: 6,
    description: "Hand-painted figurine of Aang in the Avatar State.",
  },
  {
    id: "M07",
    name: "Four Nations Poster Set",
    category: "Collectibles",
    price: 1200,
    capacity: 25,
    description: "Set of four art prints, one for each nation.",
  },
  {
    id: "M08",
    name: "Elements Keychain Set",
    category: "Accessories",
    price: 900,
    capacity: 40,
    description: "Four metal keychains for water, earth, fire and air.",
  },
  {
    id: "M09",
    name: "Jasmine Dragon Tea Mug",
    category: "Accessories",
    price: 1400,
    capacity: 18,
    description: "Ceramic mug inspired by Uncle Iroh's tea shop.",
  },
];
