import type { Category } from "./types";

export const BRAND = {
  name: "Pizza City",
  shortName: "Pizza City",
  tagline: "Bringing people together, one bite at a time",
  description:
    "Pizza City is Ghana's favourite fast-food spot for wood-fired pizza, shawarma, burgers, wings and more — serving Winneba, Cape Coast and Accra.",
  currency: "GH₵",
  email: "hello@pizzacitygh.com",
};

export interface LocationInfo {
  id: string;
  city: string;
  address: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  hours: string;
}

export const LOCATIONS: LocationInfo[] = [
  {
    id: "winneba",
    city: "Winneba",
    address: "Kojo Beedu Street, Trauma Junction, Winneba",
    phone: "+233543660553",
    phoneDisplay: "+233 54 366 0553",
    whatsapp: "https://wa.me/233543660553",
    hours: "Open 24 hours",
  },
  {
    id: "cape-coast",
    city: "Cape Coast",
    address: "Cape Coast main branch",
    phone: "+233247000746",
    phoneDisplay: "+233 24 700 0746",
    whatsapp: "https://wa.me/233247000746",
    hours: "10:00 – 23:00",
  },
  {
    id: "accra",
    city: "Accra",
    address: "North Legon, Accra",
    phone: "+233256111998",
    phoneDisplay: "+233 25 611 1998",
    whatsapp: "https://wa.me/233256111998",
    hours: "10:00 – 23:00",
  },
];

export const SOCIALS = {
  instagram: "https://www.instagram.com/pizzacitygh/",
  facebook: "https://www.facebook.com/pizzacitygh/",
  tiktok: "https://www.tiktok.com/@pizzacityghana",
};

export interface CategoryMeta {
  id: Category;
  label: string;
  image: string;
  blurb: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "pizza",
    label: "Pizza",
    image: "/images/cat-pizza.jpg",
    blurb: "Wood-fired, hand-stretched, loaded with flavour.",
  },
  {
    id: "shawarma",
    label: "Shawarma",
    image: "/images/cat-shawarma.jpg",
    blurb: "Char-grilled fillings wrapped in warm, soft bread.",
  },
  {
    id: "burger",
    label: "Burgers",
    image: "/images/cat-burger.jpg",
    blurb: "Juicy patties, toasted buns, big crunch.",
  },
  {
    id: "wings",
    label: "Wings & Sides",
    image: "/images/cat-wings.jpg",
    blurb: "Crispy wings and golden sides to share.",
  },
  {
    id: "noodles",
    label: "Noodles",
    image: "/images/cat-noodles.jpg",
    blurb: "Stir-fried noodles tossed with your favourites.",
  },
  {
    id: "milkshake",
    label: "Milkshakes",
    image: "/images/cat-milkshake.jpg",
    blurb: "Thick, creamy shakes in crowd-pleasing flavours.",
  },
];

export const CATEGORY_LABEL: Record<Category, string> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.id] = c.label;
    return acc;
  },
  {} as Record<Category, string>
);

export const CATEGORY_IMAGE: Record<Category, string> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.id] = c.image;
    return acc;
  },
  {} as Record<Category, string>
);

export const PROMO = {
  title: "Love in the Box",
  subtitle: "5-Year Anniversary",
  body: "From Dec 7 to Jan 7, enjoy a special deal on Large, Extra Large & Family pizzas.",
  start: "2025-12-07",
  end: "2026-01-07",
};
