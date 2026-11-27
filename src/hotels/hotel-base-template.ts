// Blank hotel template: the Kollol layout (front-view hero, rooms, story, dining, live-music booking, offers)
// with placeholder text and demo photos, for showing a hotel what their own site would look like.
// Copy this file, fill in the hotel's facts and photos, and add it to PROFILES in src/lib/hotel.ts.
import type { Front, LiveMusic, Room, Theme } from "@/lib/hotel";

// Demo photos are free Unsplash images (unsplash.com/license), not of any real hotel; swap in the hotel's own.
const u = (id: string) => `https://images.unsplash.com/photo-${id}?w=1200&q=75&auto=format&fit=crop`;
const slot = (label: string) => PHOTOS[label];
const PHOTOS: Record<string, string> = {
  "Front of the hotel": u("1621293954908-907159247fc8"),
  "Room type one": u("1611892440504-42a792e24d32"),
  "Room type two": u("1779870458288-95fd59cd2c5b"),
  "Room type three": u("1793963050214-4e7a9468c709"),
  "Entrance or lobby": u("1618773928121-c32242e63f39"),
  "A room": u("1644589381769-0f5374a52720"),
  Restaurant: u("1559339352-11d035aa65de"),
  "Live music or events": u("1768508951405-10e83c4a2872"),
  "Closing photo": u("1721617864119-611e4544ff07"),
  "Café or bar": u("1770739538932-433941c1267e"),
  "Live music": u("1609602126247-4ab7188b4aa1"),
  "Package one": u("1776761603930-e4509e386fbf"),
  "Package two": u("1582719508461-905c673771fd"),
};

export const HOTEL = {
  name: "Hotel Name",
  place: "Area, Cox's Bazar",
  legal: "Hotel Name Ltd.",
  facilities: "list the hotel's facilities here",
  note: "Template. Every name, rate and photo is a placeholder.",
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
  { id: "deluxe", name: "Room Type One", word: "Rest", tagline: "One line about this room.", view: "View", count: 10, maxGuests: 2, allotment: 3, fromBdt: 5000, photo: slot("Room type one"), bg: "#2f6f73", text: "#f4efe6" },
  { id: "super-deluxe", name: "Room Type Two", word: "Seaside", tagline: "One line about this room.", view: "View", count: 10, maxGuests: 2, allotment: 3, fromBdt: 7000, photo: slot("Room type two"), bg: "#9c5f36", text: "#fbf6ee" },
  { id: "family-room", name: "Room Type Three", word: "Family", tagline: "One line about this room.", view: "View", count: 5, maxGuests: 4, allotment: 2, fromBdt: 9000, photo: slot("Room type three"), bg: "#1f2c45", text: "#efe4cf" },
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

export const THEME: Theme = {
  serif: "dm-serif",
  paper: "#faf8f4",
  sand: "#ece6da",
  ink: "#1c2430",
  accent: "#2f6f73",
  accentDark: "#265c60",
  onAccent: "#f4efe6",
  deep: "#1f2c45",
  deepText: "#efe4cf",
  warm: "#b4574b",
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
