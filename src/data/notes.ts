export type Note = {
  id: string;
  title: string;
  content: string;
  updatedAt: Date;
};

export type NoteInput = {
  title: string;
  content: string;
};

export const SEED_NOTES: Note[] = [
  {
    id: "1",
    title: "Meeting Notes – Product Kickoff",
    content:
      "Discussed roadmap priorities for Q3. Key decisions: launch mobile app by August, focus on onboarding flow, reduce friction in sign-up. Action items assigned to design and engineering leads.",
    updatedAt: new Date("2026-05-11T09:30:00"),
  },
  {
    id: "2",
    title: "Book Summary: Atomic Habits",
    content:
      "Habits are the compound interest of self-improvement. Small 1% changes compound over time. Focus on systems, not goals. Identity-based habits work best — decide who you want to be, then prove it with small wins.",
    updatedAt: new Date("2026-05-10T14:15:00"),
  },
  {
    id: "3",
    title: "Grocery List",
    content:
      "Eggs, whole milk, sourdough bread, spinach, cherry tomatoes, olive oil, garlic, pasta, parmesan, Greek yogurt, blueberries.",
    updatedAt: new Date("2026-05-12T08:00:00"),
  },
  {
    id: "4",
    title: "React Native Performance Tips",
    content:
      "Use FlatList instead of ScrollView for long lists. Memoize renderItem with useCallback. Avoid anonymous functions in JSX props. Use InteractionManager for post-animation work. Profile with Flipper.",
    updatedAt: new Date("2026-05-09T17:45:00"),
  },
  {
    id: "5",
    title: "Travel Plans – Bali Trip",
    content:
      "Flight booked for June 14. Hotel in Seminyak confirmed for 5 nights. Must-visit: Tanah Lot temple, Ubud rice terraces, Uluwatu cliff sunset. Pack light, rent a scooter. Book Cooking class in advance.",
    updatedAt: new Date("2026-05-08T11:20:00"),
  },
  {
    id: "6",
    title: "Workout Routine",
    content:
      "Monday: Push – bench press, shoulder press, triceps. Wednesday: Pull – deadlift, rows, biceps. Friday: Legs – squats, lunges, calf raises. Daily: 10 min mobility work.",
    updatedAt: new Date("2026-05-07T06:30:00"),
  },
  {
    id: "7",
    title: "Ideas for Side Project",
    content:
      "A local-first notes app with end-to-end encryption. Offline-first sync using CRDTs. Markdown support. Simple pricing: free forever, pay for sync. Could use SQLite + Expo for mobile.",
    updatedAt: new Date("2026-05-06T20:00:00"),
  },
  {
    id: "8",
    title: "Birthday Dinner – Venue Research",
    content:
      "Options: Trattoria Roma (Italian, good reviews, $$), The Blue Door (modern Asian fusion, $$$), Garden Terrace (outdoor, perfect for summer evenings). Need to book at least 2 weeks ahead.",
    updatedAt: new Date("2026-05-05T16:00:00"),
  },
];
