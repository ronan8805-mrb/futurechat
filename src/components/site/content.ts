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
    kicker: "In the field",
    name: "ANSR",
    href: "https://www.ansrmycall.com",
    line: "The receptionist that does not leave at six.",
    body: "It answers in 25 languages, books the job, and emails the brief. Open at 3am. No sick days. No complaining.",
    meta: "ansrmycall.com",
    external: true,
  },
  {
    id: "desk",
    kicker: "In the studio",
    name: "Desk",
    href: "#practice",
    line: "The same brain, on the channels people already use.",
    body: "Message agents for the questions that never needed a ring — still passed to a person when the tone says they should be.",
    meta: "How we work",
    external: false,
  },
  {
    id: "bespoke",
    kicker: "In the studio",
    name: "Bespoke",
    href: "#brief",
    line: "When the desk has rules a product cannot guess.",
    body: "Private knowledge, your hand-off, your hours. We build the agent around the way the business actually runs.",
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

export const steps = [
  {
    n: "01",
    title: "Listen",
    body: "We sit with the real calls. What gets booked, what gets binned, and the sentence that means “get a person”.",
  },
  {
    n: "02",
    title: "Train",
    body: "Voice, knowledge, hours, and the hand-off. ANSR, a desk agent, or something that only your floor would recognise.",
  },
  {
    n: "03",
    title: "Go live",
    body: "A number, a dashboard, a brief in the inbox. Twenty-four hours. If it isn’t right, you walk away.",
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
  "Something else",
] as const;
