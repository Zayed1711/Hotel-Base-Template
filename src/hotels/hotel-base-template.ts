// Blank hotel template: the Kollol layout (front-view hero, rooms, story, dining, live-music booking, offers)
// with placeholder text and labelled grey photo slots, for showing a hotel what their own site would look like.
// Copy this file, fill in the hotel's facts and photos, and add it to PROFILES in src/lib/hotel.ts.
import type { Front, LiveMusic, Room, Theme } from "@/lib/hotel";

// A grey slot that says which photo goes there; swap for the hotel's real image URL.
const slot = (label: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><rect width="1200" height="900" fill="#d9d6d0"/><rect x="24" y="24" width="1152" height="852" fill="none" stroke="#a8a39a" stroke-width="4" stroke-dasharray="18 14"/><text x="600" y="440" text-anchor="middle" font-family="sans-serif" font-size="44" fill="#6f6a62">${label}</text><text x="600" y="500" text-anchor="middle" font-family="sans-serif" font-size="26" fill="#8d887f">Photo goes here</text></svg>`,
  )}`;

export const HOTEL = {
  name: "Hotel Name",
  place: "Area, Cox's Bazar",
  legal: "Hotel Name Ltd.",
  facilities: "list the hotel's facilities here",
  note: "Blank template. Every name, rate and photo is a placeholder.",
};

export const CONTACT = {
  address: "Street, Area, Cox's Bazar",
  email: "reservations@hotelname.com",
  sales: "sales@hotelname.com",
  hotline: "+880 1XXX-XXXXXX",
  whatsapp: "8801000000000",
};

export const POLICIES: Record<string, string> = {
  "check-in and check-out times": "Check-in is from [time] and check-out is by [time].",
};

export const FACTS = [
  ["00", "rooms and suites"],
  ["0 min", "walk to the beach"],
  ["24h", "front desk"],
  ["Free", "Wi-Fi"],
];

export const ROOMS: Room[] = [
  { id: "deluxe", name: "Room Type One", word: "Rest", tagline: "One line about this room.", view: "View", count: 10, maxGuests: 2, allotment: 3, fromBdt: 5000, photo: slot("Room type one"), bg: "#3d3a36", text: "#f3f0ea" },
  { id: "super-deluxe", name: "Room Type Two", word: "Seaside", tagline: "One line about this room.", view: "View", count: 10, maxGuests: 2, allotment: 3, fromBdt: 7000, photo: slot("Room type two"), bg: "#55504a", text: "#f3f0ea" },
  { id: "family-room", name: "Room Type Three", word: "Family", tagline: "One line about this room.", view: "View", count: 5, maxGuests: 4, allotment: 2, fromBdt: 9000, photo: slot("Room type three"), bg: "#2c2a27", text: "#f3f0ea" },
];

export const STORY = [
  { word: "Arrive", title: "Where the hotel is", text: "A line about the location and getting here.", photo: slot("Entrance or lobby"), bg: "#ecebe7" },
  { word: "Rest", title: "The rooms", text: "A line about the rooms.", photo: slot("A room"), bg: "#e7e5e0" },
  { word: "Savour", title: "The restaurant", text: "A line about the food.", photo: slot("Restaurant"), bg: "#ecebe7" },
  { word: "Celebrate", title: "Evenings at the hotel", text: "A line about live music or events.", photo: slot("Live music or events"), bg: "#e7e5e0" },
];
export const FINALE_PHOTO = slot("Closing photo");

export const DINING = [
  { name: "Restaurant Name", kind: "Cuisine", photo: slot("Restaurant") },
  { name: "Café or Bar", kind: "What it serves", photo: slot("Café or bar") },
  { name: "Live Music", kind: "Nights · book a table below", photo: slot("Live music") },
];

export const HALLS: { name: string; capacity: string; use: string; photo: string }[] = [];

export const OFFERS = [
  { name: "Package One", price: "৳00,000", unit: "3 days, 2 nights", points: ["What's included", "What's included", "What's included"], photo: slot("Package one") },
  { name: "Package Two", price: "৳00,000", unit: "3 days, 2 nights", points: ["What's included", "What's included", "What's included"], photo: slot("Package two") },
];

// Neutral greys so the hotel's own brand colours can go in later.
export const THEME: Theme = {
  serif: "dm-serif",
  paper: "#f7f6f3",
  sand: "#ecebe7",
  ink: "#1f1e1c",
  accent: "#3d3a36",
  accentDark: "#2c2a27",
  onAccent: "#f3f0ea",
  deep: "#24221f",
  deepText: "#e6e1d6",
  warm: "#8d887f",
};

export const FRONT: Front = {
  photo: slot("Front of the hotel"),
  eyebrow: "Street · Area · Cox's Bazar",
  title: "The hotel's headline goes here.",
  text: "Two lines about what makes the hotel worth booking: the view, the pool, the food. Book direct, no middleman.",
};

export const LIVE_MUSIC: LiveMusic = {
  venue: "Restaurant Name",
  weekdays: [4, 5, 6],
  time: "8:00 pm",
  text: "A line about the live-music nights. Guests pick a night and book a table here.",
  photo: slot("Live music"),
  maxGuests: 12,
};
