import type { StudioFocus } from "@/lib/focus";

export const languages = [
  { word: "Dia dhuit", tongue: "Irish" },
  { word: "Hello", tongue: "English" },
  { word: "Bonjour", tongue: "French" },
  { word: "Hola", tongue: "Spanish" },
  { word: "Ciao", tongue: "Italian" },
  { word: "Guten Tag", tongue: "German" },
  { word: "Hej", tongue: "Swedish" },
  { word: "Olá", tongue: "Portuguese" },
  { word: "Cześć", tongue: "Polish" },
  { word: "Namaste", tongue: "Hindi" },
] as const;

export const services: {
  id: Exclude<StudioFocus, "idle">;
  kicker: string;
  name: string;
  href: string;
  line: string;
  body: string;
  meta: string;
  external: boolean;
}[] = [
  {
    id: "ansr",
    kicker: "On the phone",
    name: "ANSR",
    href: "https://www.ansrmycall.com",
    line: "The receptionist that does not leave at six.",
    body: "It answers in 25 languages, books the job, and emails the brief. Open at 3am. No sick days. No complaining.",
    meta: "ansrmycall.com",
    external: true,
  },
  {
    id: "laundry",
    kicker: "On the floor",
    name: "LaundryTrack",
    href: "#laundry",
    line: "Every garment has a number that is never printed again.",
    body: "Labels, scans in and out, batches, and the invoice. For any laundry that moves garments to factories and needs each one counted once.",
    meta: "In the field",
    external: false,
  },
  {
    id: "bespoke",
    kicker: "In the studio",
    name: "Your floor",
    href: "#brief",
    line: "When the work has rules a product cannot guess.",
    body: "Private knowledge, your hand-off, your hours, your count. We build the system around the way the business actually runs.",
    meta: "Write a brief",
    external: false,
  },
];

export const industries = [
  { name: "Salons", line: "The six o’clock that just opened up." },
  { name: "Trades", line: "You’re on a roof. The job still books." },
  { name: "Clinics", line: "An emergency slot, without the hold music." },
  { name: "Garages", line: "Service and MOT, over the workshop noise." },
  { name: "Restaurants", line: "Covers. Not a voicemail." },
  { name: "Gyms", line: "Trials and the class that still has a mat." },
  { name: "Retail", line: "Stock questions after the shutter is down." },
  { name: "Professional", line: "Qualify it, then a human takes the chair." },
  { name: "Property", line: "A viewing while you’re at another door." },
  { name: "Hotels", line: "Late arrivals, in the language they rang in." },
] as const;

export const plans = [
  {
    name: "Starter",
    price: "€99",
    period: "/ month",
    note: "One number. Email summaries.",
    points: ["Dedicated number", "Natural voice", "Email summaries", "No full dashboard"],
    featured: false,
  },
  {
    name: "Pro",
    price: "€149",
    period: "/ month",
    note: "The dashboard most desks pick.",
    points: [
      "Dedicated number",
      "Recordings and transcripts",
      "Calendar booking",
      "Knowledge base and hand-off",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    note: "More lines. More sites. Your rules.",
    points: ["Several numbers", "Several locations", "Named onboarding", "Priority support"],
    featured: false,
  },
] as const;

export const sampleCall = [
  {
    who: "caller" as const,
    name: "Aoife K.",
    text: "Hi — I’ve a toothache since last night and I can’t get through to the desk.",
  },
  {
    who: "ansr" as const,
    name: "ANSR",
    text: "I’m sorry you’re in pain. Marion Square can see you today at half four, or tomorrow at ten past nine. Which is better?",
  },
  {
    who: "caller" as const,
    name: "Aoife K.",
    text: "Today, if you can.",
  },
  {
    who: "ansr" as const,
    name: "ANSR",
    text: "Booked for 16:40 with Dr Byrne. I’ll text the confirmation. Which tooth is it?",
  },
  {
    who: "caller" as const,
    name: "Aoife K.",
    text: "Upper left. It started after dinner.",
  },
  {
    who: "ansr" as const,
    name: "ANSR",
    text: "Noted. The brief is in the practice inbox — name, time, and the tooth. They’ll be ready when you arrive.",
  },
];

export const labelParts = [
  { code: "MILL", mean: "Factory" },
  { code: "JA", mean: "Jacket" },
  { code: "XL", mean: "Size" },
  { code: "20261120", mean: "Made" },
  { code: "001", mean: "This label" },
] as const;

export const sampleScans = [
  {
    code: "MILL-JA-XL-20261120234352-001",
    tone: "ok" as const,
    text: "Saved and counted.",
  },
  {
    code: "MILL-CO-L-20261120234352-014",
    tone: "ok" as const,
    text: "Saved and counted.",
  },
  {
    code: "MILL-JA-XL-20261120234352-001",
    tone: "warn" as const,
    text: "Already in this batch. Counted once. If it is a different garment, the label is a copy.",
  },
  {
    code: "MILL-JA-M-20261111123534",
    tone: "bad" as const,
    text: "Unknown garment. The number was cut short. Scan it again, or type it.",
  },
];

export const laundryFacts = [
  {
    title: "One number",
    body: "The barcode, the QR code and the printed text are the same number. A second copy puts that number on two jackets.",
  },
  {
    title: "Direction first",
    body: "Receiving is garments arriving at the laundry. Sending is garments leaving for the factory. Pick it before the first scan.",
  },
  {
    title: "The batch",
    body: "Complete Batch is the record the invoice is built from. A scan that never lands in a batch is still on the tablet — save it.",
  },
  {
    title: "Don’t delete",
    body: "A wrong direction, a wrong size, a spare label: there is a fix for each. Deleting a day needs the admin password, and only for a day that was wrong.",
  },
] as const;

export const laundryStack = [
  { name: "Office PC", line: "LaundryTrack 1.2.0. The only place that prints straight to the label printer, and the automatic backup." },
  { name: "cab SQUIX", line: "70 × 38 mm labels, through the sensor. A test label has no number, so it cannot make a duplicate." },
  { name: "Tablet", line: "The web app on the floor. It stays signed in for 30 days from the last time it was used." },
  { name: "Scanner", line: "A Bluetooth reader. Each barcode arrives like typing, then Enter." },
] as const;

export const steps = [
  {
    n: "01",
    title: "Sit with the work",
    body: "The calls that should have booked, or the garments that left without a scan. We start from the shift, not a template.",
  },
  {
    n: "02",
    title: "Build the system",
    body: "ANSR on the phone. LaundryTrack on the floor. Or the thing only your desk would recognise.",
  },
  {
    n: "03",
    title: "Leave it running",
    body: "A number that answers. A label that is never printed twice. Backups while the day is open. Fixes that do not wipe the count.",
  },
] as const;

export const trades = [
  "Salon",
  "Trade",
  "Clinic",
  "Garage",
  "Restaurant",
  "Gym",
  "Retail",
  "Professional",
  "Property",
  "Hotel",
  "Laundry",
  "Something else",
] as const;
