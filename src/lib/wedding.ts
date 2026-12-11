/** All invitation facts live here so every section shows the same details. */

export interface FamilyLine {
  readonly label: string;
  readonly names: string;
  /** Renders label and names on one line instead of the label stacked above. */
  readonly compact?: boolean;
}

export const GROOM_FAMILY: ReadonlyArray<FamilyLine> = [
  { label: "Son of", names: "Smt. Sunita Singh & Shri Sanjay Kumar Singh" },
  {
    label: "Dada Ji & Dadi Ji",
    names: "Lt. Shri Jay Narayan Singh & Smt. Sushila Devi",
  },
  { label: "Nana Ji", names: "Shri Pramod Kumar Singh", compact: true },
  { label: "Mama Ji", names: "Shri Anjani Kumar Singh", compact: true },
  {
    label: "Bhaiya & Bhabhi",
    names: "Smt. Twinkle Singh & Shri Prashant Parihar",
  },
];

export const BRIDE_FAMILY: ReadonlyArray<FamilyLine> = [
  { label: "Daughter of", names: "Smt. Sunita Singh & Shri Sanjay Kumar Singh" },
];

export type MedallionKind = "diya" | "urli" | "dhol" | "horse" | "chandelier";

export interface WeddingEvent {
  readonly title: string;
  readonly hindi: string;
  readonly date: string;
  readonly time: string;
  readonly place: string;
  readonly medallion: MedallionKind;
  readonly featured?: boolean;
  readonly reception?: boolean;
}

export const EVENTS: ReadonlyArray<WeddingEvent> = [
  {
    title: "Tilak Ceremony",
    hindi: "तिलक",
    date: "27 January 2027",
    time: "6:00 PM Onwards",
    place: "Singh Nivas, Near Rampur Hanuman Mandir, Deoghar",
    medallion: "diya",
  },
  {
    title: "Haldi & Mehendi",
    hindi: "हल्दी · मेहंदी",
    date: "30 January 2027",
    time: "Haldi: 11:00 AM • Mehendi: 3:00 PM",
    place: "Hotel Ekta International, Deoghar, Jharkhand",
    medallion: "urli",
  },
  {
    title: "Sangeet & Royal Dhamaal",
    hindi: "संगीत",
    date: "30 January 2027",
    time: "6:30 PM Onwards",
    place: "Hotel Ekta International, Deoghar, Jharkhand",
    medallion: "dhol",
  },
  {
    title: "Baraat & Shubh Vivah",
    hindi: "बारात · शुभ विवाह",
    date: "31 January 2027",
    time: "6:00 PM Onwards (Baraat & Saat Phere)",
    place: "The Wedding Bells, Baramuri, Bhuli Hirak Road, Dhanbad",
    medallion: "horse",
    featured: true,
  },
  {
    title: "Grand Reception",
    hindi: "स्वागत समारोह",
    date: "06 February 2027",
    time: "7:00 PM Onwards",
    place: "Dulhan Banquet Hall, Ranchi, Jharkhand",
    medallion: "chandelier",
    reception: true,
  },
];

export interface Venue {
  readonly name: string;
  readonly occasion: string;
  readonly address: string;
}

export const VENUES: ReadonlyArray<Venue> = [
  {
    name: "Hotel Ekta International",
    occasion: "Haldi, Mehendi & Sangeet — 30th Jan 2027",
    address: "S.S.M Jalan Road, Kanu Tola, Near Bajrangi Chowk, Deoghar, Jharkhand – 814112",
  },
  {
    name: "The Wedding Bells",
    occasion: "Shubh Vivah — 31st Jan 2027",
    address:
      "Baramuri, Bhuli Hirak Road, Near Asarfi Hospital, Jharudih, Dhanbad, Jharkhand – 826013",
  },
  {
    name: "Dulhan Banquet Hall",
    occasion: "Grand Reception — 6th Feb 2027",
    address: "Dulhan Banquet Hall, Ranchi, Jharkhand",
  },
];

export const REGARDS: ReadonlyArray<string> = [
  "Smt. Sunita Singh & Shri Sanjay Kumar Singh",
  "Lt. Shri Jay Narayan Singh (Dada Ji)",
  "Smt. Sushila Devi (Dadi Ji)",
  "Shri Pramod Kumar Singh (Nana Ji)",
  "Shri Anjani Kumar Singh (Mama Ji)",
  "Smt. Twinkle Singh & Shri Prashant Parihar",
  "Near & Dear Relatives, Friends & Well-Wishers",
];

// Saat Phere muhurat: 31 Jan 2027, 6:00 PM IST.
export const MUHURAT_ISO = "2027-01-31T18:00:00+05:30";
export const MUHURAT_MS = Date.parse(MUHURAT_ISO);
const CEREMONY_HOURS = 5;

export interface Countdown {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
  readonly done: boolean;
}

export function countdownTo(target: number, now: number): Countdown {
  const diff = Math.max(0, target - now);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: diff === 0,
  };
}

function utcStamp(ms: number): string {
  return new Date(ms)
    .toISOString()
    .replaceAll(/[-:]/gu, "")
    .replace(/\.\d{3}/u, "");
}

const EVENT_TITLE = "Shubh Vivah — Prasoon & Navya";
const EVENT_PLACE =
  VENUES.find((venue) => venue.name === "The Wedding Bells")?.address ?? "Dhanbad, Jharkhand";
const EVENT_DETAILS = "Baraat & Saat Phere. With the blessings of Baba Baidyanath & Mata Parvati.";

export function googleCalendarUrl(): string {
  const start = utcStamp(MUHURAT_MS);
  const end = utcStamp(MUHURAT_MS + CEREMONY_HOURS * 3_600_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT_TITLE,
    dates: `${start}/${end}`,
    details: EVENT_DETAILS,
    location: EVENT_PLACE,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function icsContent(): string {
  const start = utcStamp(MUHURAT_MS);
  const end = utcStamp(MUHURAT_MS + CEREMONY_HOURS * 3_600_000);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Prasoon & Navya//Shubh Vivah//EN",
    "BEGIN:VEVENT",
    "UID:prasoon-navya-shubh-vivah-2027@invite",
    `DTSTAMP:${start}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${EVENT_TITLE}`,
    `DESCRIPTION:${EVENT_DETAILS}`,
    `LOCATION:${EVENT_PLACE.replaceAll(",", String.raw`\,`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function mapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

// ---------- Hindi edition: the same facts, written in Hindi ----------

export type Lang = "en" | "hi";

export const GROOM_FAMILY_HI: ReadonlyArray<FamilyLine> = [
  { label: "सुपुत्र", names: "श्रीमती सुनीता सिंह एवं श्री संजय कुमार सिंह" },
  { label: "दादा जी एवं दादी जी", names: "स्व. श्री जय नारायण सिंह एवं श्रीमती सुशीला देवी" },
  { label: "नाना जी", names: "श्री प्रमोद कुमार सिंह", compact: true },
  { label: "मामा जी", names: "श्री अंजनी कुमार सिंह", compact: true },
  { label: "भैया एवं भाभी", names: "श्रीमती ट्विंकल सिंह एवं श्री प्रशांत परिहार" },
];

export const BRIDE_FAMILY_HI: ReadonlyArray<FamilyLine> = [
  { label: "सुपुत्री", names: "श्रीमती सुनीता सिंह एवं श्री संजय कुमार सिंह" },
];

export const EVENTS_HI: ReadonlyArray<WeddingEvent> = [
  {
    title: "तिलक समारोह",
    hindi: "॥ शुभारम्भ ॥",
    date: "27 जनवरी 2027",
    time: "सायं 6:00 बजे से",
    place: "सिंह निवास, रामपुर हनुमान मंदिर के निकट, देवघर",
    medallion: "diya",
  },
  {
    title: "हल्दी एवं मेहंदी",
    hindi: "॥ मंगल रस्में ॥",
    date: "30 जनवरी 2027",
    time: "हल्दी: प्रातः 11:00 बजे • मेहंदी: दोपहर 3:00 बजे",
    place: "होटल एकता इंटरनेशनल, देवघर, झारखंड",
    medallion: "urli",
  },
  {
    title: "संगीत संध्या",
    hindi: "॥ सुर संगम ॥",
    date: "30 जनवरी 2027",
    time: "सायं 6:30 बजे से",
    place: "होटल एकता इंटरनेशनल, देवघर, झारखंड",
    medallion: "dhol",
  },
  {
    title: "शुभ विवाह",
    hindi: "॥ बारात एवं सात फेरे ॥",
    date: "31 जनवरी 2027",
    time: "सायं 6:00 बजे से (बारात एवं सात फेरे)",
    place: "द वेडिंग बेल्स, बारामुड़ी, भूली हीरक रोड, धनबाद",
    medallion: "horse",
    featured: true,
  },
  {
    title: "स्वागत समारोह",
    hindi: "॥ प्रीतिभोज ॥",
    date: "06 फ़रवरी 2027",
    time: "सायं 7:00 बजे से",
    place: "दुल्हन बैंक्वेट हॉल, रांची, झारखंड",
    medallion: "chandelier",
    reception: true,
  },
];

/** Hindi venue cards keep the English address for map search, which matches it best. */
export const VENUES_HI: ReadonlyArray<Venue & { readonly mapQuery: string }> = [
  {
    name: "होटल एकता इंटरनेशनल",
    occasion: "हल्दी, मेहंदी एवं संगीत — 30 जनवरी 2027",
    address: "एस.एस.एम. जालान रोड, कानू टोला, बजरंगी चौक के निकट, देवघर, झारखंड – 814112",
    mapQuery: VENUES[0]?.address ?? "Hotel Ekta International, Deoghar",
  },
  {
    name: "द वेडिंग बेल्स",
    occasion: "शुभ विवाह — 31 जनवरी 2027",
    address: "बारामुड़ी, भूली हीरक रोड, असर्फी अस्पताल के निकट, झारुडीह, धनबाद, झारखंड – 826013",
    mapQuery: VENUES[1]?.address ?? "The Wedding Bells, Dhanbad",
  },
  {
    name: "दुल्हन बैंक्वेट हॉल",
    occasion: "स्वागत समारोह — 6 फ़रवरी 2027",
    address: "दुल्हन बैंक्वेट हॉल, रांची, झारखंड",
    mapQuery: VENUES[2]?.address ?? "Dulhan Banquet Hall, Ranchi",
  },
];

export const REGARDS_HI: ReadonlyArray<string> = [
  "श्रीमती सुनीता सिंह एवं श्री संजय कुमार सिंह",
  "स्व. श्री जय नारायण सिंह (दादा जी)",
  "श्रीमती सुशीला देवी (दादी जी)",
  "श्री प्रमोद कुमार सिंह (नाना जी)",
  "श्री अंजनी कुमार सिंह (मामा जी)",
  "श्रीमती ट्विंकल सिंह एवं श्री प्रशांत परिहार",
  "समस्त प्रियजन, मित्रगण एवं शुभचिंतक",
];

export interface WeddingData {
  readonly groomFamily: ReadonlyArray<FamilyLine>;
  readonly brideFamily: ReadonlyArray<FamilyLine>;
  readonly events: ReadonlyArray<WeddingEvent>;
  readonly venues: ReadonlyArray<Venue & { readonly mapQuery: string }>;
  readonly regards: ReadonlyArray<string>;
}

export const WEDDING: Readonly<Record<Lang, WeddingData>> = {
  en: {
    groomFamily: GROOM_FAMILY,
    brideFamily: BRIDE_FAMILY,
    events: EVENTS,
    venues: VENUES.map((venue) => ({
      name: venue.name,
      occasion: venue.occasion,
      address: venue.address,
      mapQuery: venue.address,
    })),
    regards: REGARDS,
  },
  hi: {
    groomFamily: GROOM_FAMILY_HI,
    brideFamily: BRIDE_FAMILY_HI,
    events: EVENTS_HI,
    venues: VENUES_HI,
    regards: REGARDS_HI,
  },
};
