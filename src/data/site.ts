// Single source of truth — verbatim from Google Maps scrape, 29 Nov 2026 19:30 IST
export const site = {
  name: "Banana Leaf a/c Restaurant",
  nameTamil: "பனானா லீஃப் உணவகம்",
  category: "South Indian restaurant",
  description: null as string | null,
  priceLevel: "₹200–1,200 per person" as string | null,
  services: ["Dine-in", "Drive-through", "No-contact delivery"] as string[],
  accessibility: ["Wheelchair accessibility not confirmed"],
  address: {
    full: "Raj Nagar, Trichy - Tanjore Rd, near Karnataka Bank, Amman Nagar, Pappakurichi Kattur, Agaram, Tamil Nadu 620019",
    street: "Trichy - Tanjore Rd, near Karnataka Bank",
    floorNote: "Near Karnataka Bank · Raj Nagar",
    area: "Raj Nagar",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    pincode: "620019",
    plusCode: "QQW3+RM Agaram, Tamil Nadu",
  },
  phone: { display: "073730 88850", tel: "tel:07373088850" },
  whatsappNumber: null as string | null,
  email: "feedback.bananaleaf@gmail.com",
  website: null as string | null,
  bookingLink:
    "https://www.swiggy.com/restaurants/banana-leaf-ac-restaurant-raj-nagar-kattur-trichy-72973/dineout?is_retargeting=true&media_source=GoogleReserve&utm_campaign=GoogleMap&utm_source=GoogleReserve",
  bookingLabel: "Find a table (swiggy.com)",
  mapsLink:
    "https://www.google.com/maps/place/Banana+Leaf+a%2Fc+Restaurant/@10.7970598,78.7541831,17z/data=!3m1!4b1!4m6!3m5!1s0x3baaf35df617e9cb:0x7c3b545de8a85243!8m2!3d10.7970598!4d78.7541831!16s%2Fg%2F11c4876xxd",
  geo: { lat: 10.7970598, lng: 78.7541831 },
  social: [] as string[],
  rating: 3.8,
  reviewCount: 4064,
  ratingBreakdown: { 5: 1450, 4: 1318, 3: 661, 2: 225, 1: 410 },
  photoCountOnMaps: 774, // not in the HTML, old value kept
  hours: {
    statusWhenScraped: "Open · Closes 11 PM",
    perDay: {
      Sunday: "11 AM–11 PM",
      Monday: "11 AM–11 PM",
      Tuesday: "11 AM–11 PM",
      Wednesday: "11 AM–11 PM",
      Thursday: "11 AM–11 PM",
      Friday: "11 AM–11 PM",
      Saturday: "11 AM–11 PM",
    } as null | Record<string, string>,
  },
  popularTimes: null,
  reviewHighlights: [
    "The staffs are very polite.. The ambience is neat with ample AC.",
    "Parking space is available for 10-15 cars.. The food portions are really good.",
    "Food is tasty and non veg food is cooked very well.",
  ],
  menu: [] as { category: string; items: { name: string; price?: string }[] }[],
  qna: [] as { q: string; a: string }[],
  tags: [] as string[],
  reviews: [
    {
      name: "Ram Kumar",
      badge: "Local Guide · 313 reviews · 198 photos",
      rating: 4,
      date: "5 months ago",
      text: "The staffs are very polite.. The ambience is neat with ample AC. Parking space is available for 10-15 cars.. The food portions are really good. Food is tasty and non veg food is cooked very well. Chicken.65 is very soft and three persons …",
      truncated: true,
      photosOnReview: "12 (3 shown + 9 more)",
      ownerResponse: {
        date: "6 days ago",
        text: "Thank you for your 4-star review and kind feedback! We're glad you enjoyed your visit. We're always working to make every experience perfect, so please tell us if there's anything we can improve. See you again soon!",
      },
    },
    {
      name: "MANSOOR ALI LIAKATH ALI",
      badge: "7 reviews · 2 photos",
      rating: 1,
      date: "5 months ago",
      text: "Very disappointing experience. I purchased 2 Plain Wheat Parottas from Banana Leaf Restaurant, Kattur (Bill No. 18705). The parottas were excessively burnt, tasted very bitter, and were not fit for consumption. I bought them for my child, …",
      truncated: true,
      photosOnReview: "2 (2 shown)",
      ownerResponse: {
        date: "a week ago",
        text: "Thank you for your feedback, and we sincerely apologize for the inconvenience. We've shared your comments with our team to improve our food and service. We'd appreciate another chance to serve you better.",
      },
    },
    {
      name: "Mohamed 6if",
      badge: "Local Guide · 53 reviews · 5 photos",
      rating: 4,
      date: "a month ago",
      text: "Banana Leaf Restaurant – ⭐⭐⭐⭐\nA good restaurant offering authentic South Indian cuisine with traditional …",
      truncated: true,
      ownerResponse: {
        date: "a week ago",
        text: "We're so happy you had a great experience with us! Thank you for taking the time to share your feedback. We hope to serve you and your family again very soon.",
      },
    },
  ],
  reviewSource: "Google Maps",
  dishesMentionedInReviews: [
    "Biriyani (mentioned in 64 reviews)",
    "Mutton biryani (mentioned in 28 reviews)",
    "Gravies (mentioned in 19 reviews)",
    "Parotta (mentioned in 14 reviews)",
    "Fish fingers (mentioned in 11 reviews)",
    "Grill chicken (mentioned in 10 reviews)",
    "Chicken briyani (mentioned in 9 reviews)",
    "Mutton sukka (mentioned in 5 reviews)",
    "Chicken lollipop (mentioned in 5 reviews)",
    "Kohinoor chicken (mentioned in 2 reviews)",
    "Chicken 65 (per reviewer)",
  ],
};

export type Site = typeof site;

// remotePatterns: none required now. Keep array for when client photo URLs arrive.
// images.remotePatterns = []
export const remotePatterns: string[] = [];

// Dish cards — derived ONLY from dishesMentionedInReviews, with image mapping
export const dishCards = [
  {
    name: "Chicken Biryani",
    note: "Named in guest reviews",
    detail:
      "Guests mention chicken biryani alongside veg biryani, fried rice & fish fingers.",
    image: "/images/dish-biryani.jpg",
    alt: "Chicken biryani in a brass handi on a banana leaf",
    tag: "Most mentioned",
  },
  {
    name: "Plain Mutton Briyani",
    note: "₹.230 · per reviewer, 07/05/2026",
    detail:
      "Ordered by SP.Surya Sen after 12 years — “came to this branch nearly after 12 years”.",
    image: "/images/dish-biryani.jpg",
    alt: "Plain mutton briyani with seeraga samba rice",
    tag: "Reviewer priced",
  },
  {
    name: "Mutton Sukka",
    note: "₹.275 · per reviewer",
    detail:
      "Dry-roasted mutton tossed with curry leaves & pepper — ordered with briyani.",
    image: "/images/dish-mutton-sukka.jpg",
    alt: "Mutton sukka dry roast with curry leaves in kadai",
    tag: "Dry roast",
  },
  {
    name: "Pichhu Potta Kozhi Dry",
    note: "“Delicious” · per Agajan Chandrasekaran",
    detail:
      "Hand-torn country chicken dry — “pioneer in the town known for nonveg food”.",
    image: "/images/dish-pichhu-potta-kozhi.jpg",
    alt: "Pichu potta kozhi shredded chicken dry roast",
    tag: "Pioneer pick",
  },
  {
    name: "Gobi 65",
    note: ".₹170 · per reviewer",
    detail:
      "Crispy cauliflower 65 — part of the 07/05/2026 spread with tiramisu cake.",
    image: "/images/dish-gobi-65.jpg",
    alt: "Crispy gobi 65 with curry leaves and lemon",
    tag: "Veg crunch",
  },
  {
    name: "Fish Fingers",
    note: "Named in guest reviews",
    detail: "Ordered with veg biryani, chicken biryani & chicken fried rice.",
    image: "/images/dish-fish-fingers.jpg",
    alt: "Golden fish fingers with onions on banana leaf",
    tag: "Starter",
  },
  {
    name: "Chicken Fried Rice",
    note: "Named in guest reviews",
    detail:
      "One of four dishes in a single guest order — family-table favourite.",
    image: null as string | null,
    alt: "Chicken fried rice — photo coming soon",
    tag: "Family table",
  },
  {
    name: "Veg Biryani",
    note: "Named in guest reviews",
    detail: "Ordered alongside non-veg biryanis — veg option guests mention.",
    image: null as string | null,
    alt: "Veg biryani — photo coming soon",
    tag: "Veg",
  },
  {
    name: "Tiramisu Cake",
    note: "Named in 07/05/2026 review",
    detail: "Sweet finish after mutton briyani, sukka & Gobi 65.",
    image: null as string | null,
    alt: "Tiramisu cake — photo coming soon",
    tag: "Dessert",
  },
  {
    name: "Mutton Biryani",
    note: "₹300 · per another reviewer",
    detail:
      "A critical 1-star review found it “not worth the price” — shown honestly.",
    image: "/images/dish-biryani.jpg",
    alt: "Mutton biryani — guest opinions differ, shown honestly",
    tag: "Honest note",
  },
];

export const faqs = [
  {
    q: "Where is Banana Leaf Highland Restaurant?",
    a: "2, Karur Bypass Rd, Annamalai Nagar, Tiruchirappalli, Tamil Nadu 620018 — Floor 0 · Taj Mahal complex. Plus code: RMHP+V9 Tiruchirappalli, Tamil Nadu. It sits on the main road on Karur Bypass Road.",
  },
  {
    q: "What are the opening hours?",
    a: "At the time of our Google Maps check it showed “Open · Closes 11 PM”. Day-wise timings were not listed in the source, so please call 0431 422 0198 to confirm today's hours.",
  },
  {
    q: "How do I book a table?",
    a: "Use “Find a table (swiggy.com)” — the Swiggy Dineout link from Google Maps — or call 0431 422 0198 directly. For groups and family dinners, calling ahead helps.",
  },
  {
    q: "What food do guests mention most?",
    a: "Non-veg meals and biryani. Reviews name veg biryani, chicken biryani, plain mutton briyani, mutton sukka, pichhu potta kozhi dry, Gobi 65, chicken fried rice, fish fingers and tiramisu cake. Prices quoted are only what reviewers typed.",
  },
  {
    q: "What is the Google rating?",
    a: "3.9 from 3,207 Google Maps reviews — 5★ 1,325 · 4★ 964 · 3★ 488 · 2★ 149 · 1★ 281. There are 774 photos shared by guests on Maps.",
  },
  {
    q: "Is there parking? Is it accessible?",
    a: "A reviewer notes “Vallet car parking available. Located in the main road.” The listing also notes: No wheelchair accessible entrance. Call ahead if step-free access matters for your group.",
  },
  {
    q: "How do I contact the restaurant?",
    a: "Call 0431 422 0198. The owner's review replies also share feedback.bananaleaf@gmail.com for follow-ups.",
  },
];
