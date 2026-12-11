import type { Lang } from "@/lib/wedding";

/** Every on-screen phrase of the invitation, per edition. */
export interface Copy {
  readonly groomName: string;
  readonly brideName: string;
  readonly envelopeLead: string;
  readonly envelopeLead2: string;
  readonly envelopeWelcome: string;
  readonly envelopeCard: string;
  readonly envelopeHint: string;
  readonly envelopeOpen: string;
  readonly darshan: string;
  readonly shlokaMeaning: string;
  readonly invite: string;
  readonly withWord: string;
  readonly groom: string;
  readonly bride: string;
  readonly groomPlace: string;
  readonly bridePlace: string;
  readonly muhuratDate: string;
  readonly muhuratPlace: string;
  readonly detailsTitle: string;
  readonly scratchHint: string;
  readonly cards: ReadonlyArray<{
    readonly label: string;
    readonly value: string;
    readonly detail: string;
  }>;
  readonly uncover: string;
  readonly celebrationsTitle: string;
  readonly scrollHint: string;
  readonly scrollCue: string;
  readonly mainCeremony: string;
  readonly graceOf: string;
  readonly deities: string;
  readonly shower: string;
  readonly bell: string;
  readonly destinations: string;
  readonly maps: string;
  readonly copyAddress: string;
  readonly copied: string;
  readonly untilTitle: string;
  readonly untilSub: string;
  readonly units: readonly [string, string, string, string];
  readonly saptapadiSub: string;
  readonly done: string;
  readonly calendar: string;
  readonly ics: string;
  readonly whatsapp: string;
  readonly shareText: string;
  readonly regardsTitle: string;
  readonly signature: string;
  readonly playSong: string;
  readonly songUnavailable: string;
  readonly musicOn: string;
  readonly musicOff: string;
  readonly replay: string;
  /** Canvas font for the scratch-card cover label. */
  readonly canvasLabelFont: string;
  readonly canvasHintFont: string;
}

export const COPY: Readonly<Record<Lang, Copy>> = {
  en: {
    groomName: "Prasoon",
    brideName: "Navya",
    envelopeLead: "A sacred thread is being tied…",
    envelopeLead2: "you are part of it.",
    envelopeWelcome: "Aapka Hardik Swagat — with love, the Singh & Parihar families",
    envelopeCard: "Prasoon & Navya · 31 January 2027",
    envelopeHint: "TAP THE SEAL TO OPEN",
    envelopeOpen: "Open the wedding invitation",
    darshan: "VIGHNAHARTA'S DARSHAN",
    shlokaMeaning:
      "O Lord of the curved trunk and mighty form, radiant as a million suns — remove every obstacle from all our endeavours, always.",
    invite:
      "With the divine blessings of Baba Baidyanath & Mata Parvati, we cordially invite you to celebrate the wedding ceremony of",
    withWord: "— with —",
    groom: "THE GROOM",
    bride: "THE BRIDE",
    groomPlace: "DEOGHAR, JHARKHAND",
    bridePlace: "DHANBAD, JHARKHAND",
    muhuratDate: "Sunday, 31 January 2027",
    muhuratPlace: "The Wedding Bells, Dhanbad, Jharkhand",
    detailsTitle: "The Details",
    scratchHint: "scratch to reveal",
    cards: [
      { label: "DATE", value: "31 Jan 2027", detail: "Sunday Muhurat" },
      { label: "TIME", value: "6:00 PM", detail: "Baraat & Phere" },
      { label: "VENUE", value: "The Wedding Bells", detail: "Bhuli Hirak Road, Dhanbad" },
    ],
    uncover: "UNCOVER ALL DETAILS",
    celebrationsTitle: "The Celebrations",
    scrollHint: "Scroll through each moment",
    scrollCue: "Scroll down to continue",
    mainCeremony: "THE MAIN CEREMONY",
    graceOf: "DIVINE GRACE OF",
    deities: "Baba Baidyanath & Mata Parvati",
    shower: "SHOWER BEL PATRA & FLOWERS",
    bell: "SOUND MANDIR GHANTA",
    destinations: "THE DESTINATIONS",
    maps: "GOOGLE MAPS",
    copyAddress: "COPY ADDRESS",
    copied: "COPIED",
    untilTitle: "UNTIL THE SAAT PHERE",
    untilSub: "Beneath the mandap, beside the sacred fire",
    units: ["Days", "Hours", "Minutes", "Seconds"],
    saptapadiSub: "Seven steps. A lifetime together.",
    done: "Shubh Vivah Sampann!",
    calendar: "GOOGLE CALENDAR",
    ics: "SAVE .ICS",
    whatsapp: "WHATSAPP",
    shareText:
      "॥ शुभ विवाह ॥\nYou are warmly invited to the wedding of Prasoon & Navya — Sunday, 31 January 2027, The Wedding Bells, Dhanbad.",
    regardsTitle: "WITH WARMEST REGARDS & CORDIAL COMPLIMENTS FROM",
    signature: "Prasoon & Navya",
    playSong: "PLAY MANGAL RANG",
    songUnavailable: "SONG UNAVAILABLE",
    musicOn: "Turn music on",
    musicOff: "Turn music off",
    replay: "Replay the invitation from the start",
    canvasLabelFont: "600 11px Cinzel, serif",
    canvasHintFont: "italic 13px 'Cormorant Garamond', serif",
  },
  hi: {
    groomName: "प्रसून",
    brideName: "नव्या",
    envelopeLead: "एक पवित्र बंधन बँध रहा है…",
    envelopeLead2: "और आप उसका हिस्सा हैं।",
    envelopeWelcome: "आपका हार्दिक स्वागत — सस्नेह, सिंह एवं परिहार परिवार",
    envelopeCard: "प्रसून एवं नव्या · 31 जनवरी 2027",
    envelopeHint: "खोलने के लिए मुहर को स्पर्श करें",
    envelopeOpen: "विवाह निमंत्रण खोलें",
    darshan: "॥ विघ्नहर्ता के दर्शन ॥",
    shlokaMeaning:
      "हे वक्र सूँड़ और विशाल काया वाले, करोड़ों सूर्यों के समान तेजस्वी देव — हमारे सभी कार्यों को सदा निर्विघ्न करें।",
    invite:
      "बाबा बैद्यनाथ एवं माता पार्वती के दिव्य आशीर्वाद से, आप सपरिवार सादर आमंत्रित हैं इनके शुभ विवाह में",
    withWord: "— संग —",
    groom: "वर",
    bride: "वधू",
    groomPlace: "देवघर, झारखंड",
    bridePlace: "धनबाद, झारखंड",
    muhuratDate: "रविवार, 31 जनवरी 2027",
    muhuratPlace: "द वेडिंग बेल्स, धनबाद, झारखंड",
    detailsTitle: "विवरण",
    scratchHint: "खुरचकर देखें",
    cards: [
      { label: "तिथि", value: "31 जनवरी 2027", detail: "रविवार, शुभ मुहूर्त" },
      { label: "समय", value: "सायं 6:00 बजे", detail: "बारात एवं फेरे" },
      { label: "स्थान", value: "द वेडिंग बेल्स", detail: "भूली हीरक रोड, धनबाद" },
    ],
    uncover: "सभी विवरण देखें",
    celebrationsTitle: "उत्सव",
    scrollHint: "हर मंगल क्षण देखने के लिए आगे बढ़ें",
    scrollCue: "आगे देखने के लिए नीचे स्क्रॉल करें",
    mainCeremony: "॥ मुख्य संस्कार ॥",
    graceOf: "दिव्य कृपा",
    deities: "बाबा बैद्यनाथ एवं माता पार्वती",
    shower: "बेलपत्र एवं पुष्प अर्पित करें",
    bell: "मंदिर का घंटा बजाएँ",
    destinations: "कार्यक्रम स्थल",
    maps: "गूगल मैप्स",
    copyAddress: "पता कॉपी करें",
    copied: "कॉपी हो गया",
    untilTitle: "सात फेरों तक",
    untilSub: "मंडप के नीचे, पवित्र अग्नि के समक्ष",
    units: ["दिन", "घंटे", "मिनट", "सेकंड"],
    saptapadiSub: "सात वचन, सात जन्मों का साथ।",
    done: "शुभ विवाह सम्पन्न!",
    calendar: "गूगल कैलेंडर",
    ics: "कैलेंडर में सहेजें",
    whatsapp: "व्हाट्सऐप",
    shareText:
      "॥ शुभ विवाह ॥\nप्रसून एवं नव्या के शुभ विवाह में आप सादर आमंत्रित हैं — रविवार, 31 जनवरी 2027, द वेडिंग बेल्स, धनबाद।",
    regardsTitle: "दर्शनाभिलाषी एवं स्वागतोत्सुक",
    signature: "प्रसून एवं नव्या",
    playSong: "मंगल रंग चलाएँ",
    songUnavailable: "गीत उपलब्ध नहीं",
    musicOn: "संगीत चालू करें",
    musicOff: "संगीत बंद करें",
    replay: "निमंत्रण फिर से आरम्भ करें",
    canvasLabelFont: "16px 'Rozha One', serif",
    canvasHintFont: "14px 'Tiro Devanagari Hindi', serif",
  },
};
