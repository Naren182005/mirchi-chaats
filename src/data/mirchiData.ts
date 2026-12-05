export interface MirchiMenuItem {
  id: string;
  name: string;
  category:
    | "Chaats & Puri"
    | "Bhel"
    | "Dahi Chaats"
    | "Pav Bhaji"
    | "Samosas"
    | "Kachoris"
    | "Cutlets"
    | "Mojitos"
    | "Combos";
  price: number;
  spiceLevel: "Mild" | "Medium" | "Spicy";
  isBestseller?: boolean;
  image: string;
  description: string;
  highlights: string[];
}

export const MIRCHI_BRAND = {
  name: "MIRCHI CHAATS",
  tagline: "Hot, Tangy & Crunchy",
  subTagline: "Freshly prepared, tasty and affordable street food.",
  address: "29-525, Vysial Street, Town Hall",
  city: "Coimbatore",
  pincode: "641001",
  state: "Tamil Nadu",
  country: "India",
  fullAddress: "29-525, Vysial Street, Town Hall, Coimbatore, Tamil Nadu 641001, India",
  googleRating: "4.3",
  googleReviewsCount: 502,
  primaryWhatsapp: "919994147744",
  primaryPhone: "9994147744",
  phones: ["9994367744", "9994147744", "9597400881"],
  colors: {
    primaryYellow: "#FFDE00",
    secondaryRed: "#DC2626",
    darkChilli: "#1E0B0E",
    warmCream: "#FFFDF5",
  },
};

export const MIRCHI_FRANCHISE = {
  headline: "Partner with Mirchi Chaats",
  pillars: [
    "We serve at your place.",
    "You are the boss.",
    "Brand name is ours.",
    "We are running a successful franchise.",
    "Contact our team.",
  ],
  feeNote:
    "Franchise fee is tailored to your location and its crowd-pulling potential — ensuring fair, high-ROI store economics.",
  contacts: ["9994367744", "9994147744", "9597400881"],
};

// User-provided & sequence-backed food images
const IMG_MASALA_PURI =
  "https://images.openai.com/static-rsc-4/zbgHEt20lOJNdwZV1GZo6i26Bs4q-WzDeO2OLrHfeu4rWzBWJ651X2MPbPgrdQOi5Pj7sb4fJGTNU_qKjPk1bddmf9peCt7I3JFeCsmbqRYVqQVk-a9zcmgU7A-7hDoXR3aYRMniE4LbWLw3vk6TZ_SDhtrIqHaaZ0Mg6QvXb7I?purpose=inline";
const IMG_BHEL_PURI =
  "https://images.openai.com/static-rsc-4/zS5mF32eGty82AtN4FAmwn7ovdm_5QPp_Xywc8BviIZlhF5AtfaQUVChyUx_TnqeBXLmVknm0ZIhzLL_CGIWkr0sLryOHMTI0EDTb9_1scWhm0maFxEJB2tY57ikSQ7K8HweHzuJW8-o854_UctvWpa1BJxmGRrXViXm6f7bJLA?purpose=inline";
const IMG_DAHI_PURI =
  "https://images.openai.com/static-rsc-4/3ClQZXom6eESBFwKpadcNlScM6kt2nUlGLp5kh4UJ3hQsQ0UoMuIJdRN1rIAIFidRbQt4yIF2ASn5_KXM4iX4o5pRDCMy7oou3Jep5tebqIdB5sVPk5oT1XrLsv0OV6hp0eDzmRj9t6VPHIWRReH67gRFgvcm8VRYvmEAFGbnjU?purpose=inline";
const IMG_CHEESE_PAV_BHAJI =
  "https://images.openai.com/static-rsc-4/HPensU6zquhlb9IrM8Wv9Oryen1woJndCyq7Ts1Qa4FK6Mn6vabc7-yei3l9EIRTZ-tG0-I930349OCSax8pWvNPlP9ujXWTcm4ZegiHPIJzIgRtJXwHBiy5U5CIv8E1TntvxycAKpbt22NE1esju8vfXicytXDL5sNLQVoH6y0?purpose=inline";

export const MIRCHI_MENU_ITEMS: MirchiMenuItem[] = [
  // Chaats & Puri
  {
    id: "masala-puri",
    name: "Masala Puri",
    category: "Chaats & Puri",
    price: 60,
    spiceLevel: "Medium",
    isBestseller: true,
    image: IMG_MASALA_PURI,
    description:
      "Coimbatore's #1 street classic: crispy crushed puris soaked in piping-hot spiced dried-pea ragda, topped with crunchy onions, coriander, and fine nylon sev.",
    highlights: ["Hot Spiced Ragda", "Crispy Puris", "House Masala Blend"],
  },
  {
    id: "pani-puri",
    name: "Pani Puri",
    category: "Chaats & Puri",
    price: 60,
    spiceLevel: "Spicy",
    isBestseller: true,
    image: "/sequence/frame_0048.png",
    description:
      "Hollow golden puris stuffed with seasoned potato-pea mix and served with chilled teekha mint-coriander pani and tangy tamarind water.",
    highlights: ["Chilled Mint Pani", "6 Crisp Puris", "Freshly Prepared"],
  },
  {
    id: "sev-puri",
    name: "Sev Puri",
    category: "Chaats & Puri",
    price: 65,
    spiceLevel: "Mild",
    image: IMG_MASALA_PURI,
    description:
      "Crisp flat papdis layered with spiced potatoes, finely diced onions, tangy house masala, and a generous mound of golden nylon sev.",
    highlights: ["Crunchy Papdi", "Extra Nylon Sev", "Tangy & Crisp"],
  },
  {
    id: "mirchi-spl-spicy",
    name: "Mirchi Spl Spicy Chaat",
    category: "Chaats & Puri",
    price: 60,
    spiceLevel: "Spicy",
    isBestseller: true,
    image: "/sequence/frame_0048.png",
    description:
      "Our Vysial Street signature! Fiery red-chilli spiced ragda layered with crushed puris, roasted cumin, and crunchy sev.",
    highlights: ["Signature Fiery Kick", "Town Hall Favourite", "Hot & Crunchy"],
  },

  // Bhel (Explicitly uses masala, NOT chutney!)
  {
    id: "bhel-puri",
    name: "Bhel Puri (Masala Style)",
    category: "Bhel",
    price: 60,
    spiceLevel: "Medium",
    isBestseller: true,
    image: IMG_BHEL_PURI,
    description:
      "Authentic Mirchi Chaats Bhel tossed with our signature dry & hot street masala — never soggy chutney! Light, crunchy puffed rice with onions, peanuts, and crispy sev.",
    highlights: ["Prepared with Masala, Not Chutney", "Extra Crunchy Puffed Rice", "Zero Sogginess"],
  },
  {
    id: "mushroom-bhel",
    name: "Mushroom Masala Bhel",
    category: "Bhel",
    price: 70,
    spiceLevel: "Spicy",
    image: IMG_BHEL_PURI,
    description:
      "Crispy puffed rice tossed with savoury tawa-roasted mushroom kalan and our signature aromatic masala (no chutney), finished with fresh coriander and sev.",
    highlights: ["Tawa Mushroom Kalan", "Masala-Tossed (No Chutney)", "Coimbatore Twist"],
  },
  {
    id: "bombay-bhel",
    name: "Bombay Masala Bhel",
    category: "Bhel",
    price: 65,
    spiceLevel: "Medium",
    image: IMG_BHEL_PURI,
    description:
      "Crunchy puffed rice, roasted peanuts, and crushed papdi tossed exclusively in our tangy house spice masala — zero chutney for maximum crunch.",
    highlights: ["Signature Spice Masala", "No Chutney Used", "Roasted Peanuts"],
  },

  // Dahi Chaats
  {
    id: "dahi-puri",
    name: "Dahi Puri",
    category: "Dahi Chaats",
    price: 80,
    spiceLevel: "Mild",
    isBestseller: true,
    image: IMG_DAHI_PURI,
    description:
      "Crisp hollow puris filled with spiced potato, chilled sweet-spiced thick curd, roasted cumin powder, pomegranate pearls, and fine sev.",
    highlights: ["Chilled Thick Curd", "Pomegranate & Sev", "Sweet & Tangy"],
  },
  {
    id: "dahi-papdi",
    name: "Dahi Papdi Chaat",
    category: "Dahi Chaats",
    price: 80,
    spiceLevel: "Mild",
    image: IMG_DAHI_PURI,
    description:
      "Crunchy golden papdi discs topped with creamy chilled dahi, boiled potatoes, house chaat masala, and crispy sev.",
    highlights: ["Creamy Dahi", "Crunchy Papdi", "Cooling & Tangy"],
  },
  {
    id: "dahi-kachori",
    name: "Dahi Kachori",
    category: "Dahi Chaats",
    price: 70,
    spiceLevel: "Mild",
    image: IMG_DAHI_PURI,
    description:
      "Flaky stuffed dal kachori crushed and drenched in chilled sweet curd, aromatic chaat masala, and crunchy sev.",
    highlights: ["Flaky Dal Kachori", "Chilled Curd", "Rich Texture"],
  },

  // Pav Bhaji
  {
    id: "cheese-pav-bhaji",
    name: "Cheese Pav Bhaji",
    category: "Pav Bhaji",
    price: 130,
    spiceLevel: "Medium",
    isBestseller: true,
    image: IMG_CHEESE_PAV_BHAJI,
    description:
      "Rich buttery Mumbai-style vegetable bhaji simmered on a hot tawa, crowned with lavish grated melted cheese and served with butter-toasted pav.",
    highlights: ["Lavish Melted Cheese", "Butter-Toasted Pav", "Hot Tawa Bhaji"],
  },
  {
    id: "pav-bhaji-plain",
    name: "Classic Butter Pav Bhaji",
    category: "Pav Bhaji",
    price: 100,
    spiceLevel: "Medium",
    image: IMG_CHEESE_PAV_BHAJI,
    description:
      "Slow-mashed spiced vegetables cooked on a flat tawa with generous butter and house pav bhaji masala, served with two soft toasted pavs.",
    highlights: ["Generous Butter", "House Bhaji Masala", "2 Soft Pavs"],
  },

  // Samosas
  {
    id: "masala-samosa",
    name: "Masala Samosa Chaat",
    category: "Samosas",
    price: 60,
    spiceLevel: "Spicy",
    image: IMG_MASALA_PURI,
    description:
      "Golden crispy Punjabi samosa crushed and smothered in steaming spiced ragda, onions, and crunchy sev.",
    highlights: ["Hot Ragda Topping", "Crispy Pastry", "Street Favourite"],
  },
  {
    id: "samosa-plain",
    name: "Crispy Samosa (Plain)",
    category: "Samosas",
    price: 25,
    spiceLevel: "Mild",
    image: "/sequence/frame_0048.png",
    description:
      "Flaky, golden-fried triangle pastry stuffed with roasted cumin, green peas, and spiced potato filling.",
    highlights: ["Golden Flaky Crust", "Spiced Potato-Pea", "Pocket-Friendly"],
  },

  // Kachoris
  {
    id: "masala-kachori",
    name: "Masala Kachori Chaat",
    category: "Kachoris",
    price: 60,
    spiceLevel: "Medium",
    image: IMG_MASALA_PURI,
    description:
      "Crisp puffed dal kachori topped with hot spiced ragda, diced onions, coriander, and crunchy nylon sev.",
    highlights: ["Spiced Dal Filling", "Hot Ragda", "Crunchy Sev"],
  },
  {
    id: "kachori-plain",
    name: "Flaky Kachori (Plain)",
    category: "Kachoris",
    price: 30,
    spiceLevel: "Mild",
    image: "/sequence/frame_0048.png",
    description:
      "Traditional crispy puffed kachori packed with aromatic roasted moong dal and fennel spice.",
    highlights: ["Crispy Puff", "Moong Dal Stuffing", "Evening Snack"],
  },

  // Cutlets
  {
    id: "masala-cutlet",
    name: "Masala Cutlet Chaat",
    category: "Cutlets",
    price: 60,
    spiceLevel: "Medium",
    image: IMG_MASALA_PURI,
    description:
      "Tawa-seared crispy vegetable cutlet broken into piping-hot spiced ragda with onions, masala, and fine sev.",
    highlights: ["Tawa-Seared Cutlet", "Steaming Ragda", "High Crunch"],
  },
  {
    id: "cutlet-plain",
    name: "Crispy Veg Cutlet",
    category: "Cutlets",
    price: 25,
    spiceLevel: "Mild",
    image: "/sequence/frame_0048.png",
    description:
      "Golden crumb-coated vegetable patty pan-seared crisp on the outside and soft and savoury inside.",
    highlights: ["Golden Crumb Crust", "Fresh Veggies", "Hot Off Tawa"],
  },

  // Mojitos
  {
    id: "lemon-mint-mojito",
    name: "Lemon Mint Mojito",
    category: "Mojitos",
    price: 70,
    spiceLevel: "Mild",
    image: "/sequence/frame_0001.png",
    description:
      "Refreshing crushed mint leaves, zesty Coimbatore lemon juice, and sparkling fizz — the ultimate cooler alongside spicy chaats.",
    highlights: ["Fresh Crushed Mint", "Zesty Lemon", "Ice-Cold Fizz"],
  },
  {
    id: "blue-heaven-mojito",
    name: "Blue Heaven Mojito",
    category: "Mojitos",
    price: 70,
    spiceLevel: "Mild",
    image: "/sequence/frame_0001.png",
    description:
      "Vibrant citrus-blue mocktail with chilled soda, lime splash, and mint — refreshing and Instagram-ready.",
    highlights: ["Chilled Citrus", "Vibrant Blue Fizz", "Zero Alcohol"],
  },

  // Combos
  {
    id: "townhall-combo",
    name: "Town Hall Chaat Combo",
    category: "Combos",
    price: 180,
    spiceLevel: "Medium",
    isBestseller: true,
    image: IMG_MASALA_PURI,
    description:
      "Best-value feast: 1 Masala Puri + 1 Bhel Puri (Masala Style, no chutney) + 1 Lemon Mint Mojito.",
    highlights: ["Best Value", "3 Crowd Favourites", "Hot, Tangy & Crunchy"],
  },
  {
    id: "cheese-dahi-combo",
    name: "Cheese & Dahi Feast Combo",
    category: "Combos",
    price: 260,
    spiceLevel: "Mild",
    image: IMG_CHEESE_PAV_BHAJI,
    description:
      "Indulgent duo: 1 Cheese Pav Bhaji + 1 Dahi Puri + 1 Blue Heaven Mojito for the complete Mirchi Chaats experience.",
    highlights: ["Family & Friends Pick", "Melted Cheese + Chilled Dahi", "Includes Mojito"],
  },
];
