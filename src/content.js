// Edit every piece of text, date, link and photo path here.
export const content = {
  // COLOUR THEME — change this ONE word to switch the look of the whole site:
  //   "rose-light" = soft blush page, berry-rose card with rose-gold (lighter glossy look)
  //   "rose"       = dark wine / plum with rose-gold
  //   "royal"      = deep sapphire blue with gold (royal look)
  //   "classic"    = white & gold (original look)
  theme: "rose",

  // Countdown timer target (ISO date-time with timezone). Change this ONE line to move the timer.
  countdown: { target: "2026-12-24T03:18:00+05:30" },
  mapsUrl: "https://maps.app.goo.gl/xsJLU4nLSn8tpSXi8",
  receptionMapsUrl: "https://maps.app.goo.gl/sfgd3bta7ncGgeJe7?g_st=iw",
  assets: { bridgePhoto: "/images/bridge-bg.png", music: "/audio/music.mp3", ganesh: "/images/ganesh.png" },

  welcome: {
    pill: "💡 Tap to switch on the bridge lights",
    title: ["Welcome to", "Rajamahendravaram"],
    subtitle: "Touch anywhere on the Godavari Bridge to illuminate the evening sky",
    eyebrow: "We invite you to celebrate the union of",
    groom: "Lokesh",
    and: "and",
    bride: "Raji",
    button: "✨ Open wedding invitation →",
  },

  invite: {
    blessing: "With the blessings of",
    families: "All Our Beloved Families & Friends",
    invited: "✦ YOU ARE INVITED ✦",
    and: "AND",
    knot: "ARE TYING THE KNOT",
    couplePhoto: "/images/couple.jpg",   // combined photo shown behind the groom & bride details
    groom: {
      role: "THE GROOM",
      name: "Chi. Thotakura Lokesh", rel: "S/O",
      parents: ["Sri Thotakura Srinivas", "& Smt. Thotakura Subba Laxmi"],
    },
    bride: {
      role: "THE BRIDE",
      name: "Chi. La. Sow. Korla Raji", rel: "D/O",
      parents: ["Sri Korla Veera Venkata Satyanarayana", "& Smt. Korla Durga Bhavani"],
    },
    marriageLabel: "MARRIAGE",
    date: "Wednesday Night,\n23rd December 2026",
    events: [
      { title: "Muhurtham", time: "3:18 AM", note: "Early hours of Thursday, 24th December" },
    ],
    receptionLabel: "RECEPTION",
    receptionDate: "Friday, 25th December 2026",
    receptionEvents: [
      { title: "Lunch & Reception", time: "10:00 AM", note: "Onwards" },
    ],
    venueLabel: "VENUE",
    venueName: ["Sri Prasanna Vighneshwara Function Hall", "Ramachandrapuram."],
    ReceptionVenueName: ["Chamber of Commerce Trust", "Rajahmundry."],
  },

  reveal: {
    eyebrow: "Interactive reveal",
    title: "Scratch to Unlock the Muhurtham Time",
    label: "MUHURTHAM",
    time: "3:18 AM",
    note: "23rd Dec Night · Early hours of 24th Dec",
    cover: "✨ SCRATCH TO REVEAL ✨",
    hint: "Rub gently with your finger",
  },

  venue: {
    eyebrow: "Wedding venue & directions",
    title: "Sri Prasanna Vighneshwara Function Hall",
    address: "Kakinada Road, Ramachandrapuram, Andhra Pradesh",
    times: "Muhurtham: 3:18 AM · 23rd Dec Night (Early hours of Thursday, 24th Dec)",
    mapsLabel: "📍 Open in Google Maps",
    calendarLabel: "📅 Save to calendar",
    calendar: {
      start: "2026-12-24T03:18:00+05:30",
      durationHours: 3,
      summary: "Lokesh & Raji Wedding",
      location: "Sri Prasanna Vighneshwara Function Hall, Kakinada Road, Ramachandrapuram",
      description: "Muhurtham 3:18 AM, 23rd Dec night (early hours of 24th Dec).",
    },
  },

  receptionVenue: {
    eyebrow: "Reception venue & directions",
    title: "Chamber of Commerce Trust",
    address: "Gowthami Ghat Rd, Tyagaraja Nagar, Rajamahendravaram, Andhra Pradesh",
    times: "Lunch & Reception: 25th Dec, 10:00 AM onwards",
    mapsLabel: "📍 Open in Google Maps",
    calendarLabel: "📅 Save to calendar",
    calendar: {
      start: "2026-12-25T10:00:00+05:30",
      durationHours: 3,
      summary: "Lokesh & Raji Reception",
      location: "Chamber of Commerce Trust, Gowthami Ghat Rd, Rajahmundry",
      description: "Lunch & Reception, 25th Dec, 10:00 AM onwards.",
    },
  },

  thanks: {
    title: "With Best Compliments From",
    text: "All the family & friends who have been a part of our lives and made this journey memorable.",
    blessingsLabel: "✨ Shower blessings",
    shareLabel: "📲 Share invite with friends",
    copiedLabel: "✅ Link copied",
    footer: "Lokesh & Raji",
    share: {
      title: "Lokesh & Raji | Wedding Invitation",
      text: "You are invited to the wedding of Lokesh & Raji on the night of 23rd Dec 2026 (Muhurtham 3:18 AM, early hours of 24th Dec) at Sri Prasanna Vighneshwara Function Hall, Ramachandrapuram.",
    },
  },

  dock: { invite: "💌 INVITE", bridge: "🌉 Bridge" },
  countdownLabels: ["Days", "Hours", "Mins", "Secs"],
};

// ---------------------------------------------------------------------------
// TELUGU — shown when the guest picks "తెలుగు" in the tabs at the top.
// Only text lives here; dates, links, photos and colours come from `content` above.
// Keep the same keys as the English text when editing.
// ---------------------------------------------------------------------------
export const contentTe = {
  welcome: {
    pill: "💡 వంతెన దీపాలు వెలిగించేందుకు తాకండి",
    title: ["రాజమహేంద్రవరానికి", "స్వాగతం"],
    subtitle: "సాయంత్రపు ఆకాశాన్ని వెలిగించేందుకు గోదావరి వంతెనపై ఎక్కడైనా తాకండి",
    eyebrow: "ఈ శుభ వివాహానికి మీకు సాదర ఆహ్వానం",
    groom: "లోకేష్",
    and: "మరియు",
    bride: "రాజీ",
    button: "✨ వివాహ ఆహ్వాన పత్రిక తెరవండి →",
  },

  invite: {
    blessing: "ప్రియమైన కుటుంబ సభ్యులు & బంధుమిత్రులందరి",
    families: "ఆశీస్సులతో",
    invited: "✦ మీకు సాదర ఆహ్వానం ✦",
    and: "మరియు",
    knot: "వివాహ బంధంతో ఒక్కటవుతున్నారు",
    groom: {
      role: "వరుడు",
      name: "చి. తోటకూర లోకేష్", rel: "కుమారుడు",
      parents: ["శ్రీ తోటకూర శ్రీనివాస్", "& శ్రీమతి తోటకూర సుబ్బలక్ష్మి"],
    },
    bride: {
      role: "వధువు",
      name: "చి. ల. సౌ. కొర్ల రాజీ", rel: "కుమార్తె",
      parents: ["శ్రీ కొర్ల వీర వెంకట సత్యనారాయణ", "& శ్రీమతి కొర్ల దుర్గా భవాని"],
    },
    marriageLabel: "శుభ వివాహం",
    date: "బుధవారం రాత్రి,\n23 డిసెంబర్ 2026",
    events: [
      { title: "ముహూర్తం", time: "తెల్లవారుజాము 3:18", note: "గురువారం, 24 డిసెంబర్" },
    ],
    receptionLabel: "రిసెప్షన్",
    receptionDate: "శుక్రవారం, 25 డిసెంబర్ 2026",
    receptionEvents: [
      { title: "విందు & రిసెప్షన్", time: "ఉదయం 10:00", note: "గంటల నుండి" },
    ],
    venueLabel: "వేదిక",
    venueName: ["శ్రీ ప్రసన్న విఘ్నేశ్వర ఫంక్షన్ హాల్", "రామచంద్రపురం."],
    ReceptionVenueName: ["ఛాంబర్ ఆఫ్ కామర్స్ ట్రస్ట్", "రాజమండ్రి."],
  },

  reveal: {
    eyebrow: "స్క్రాచ్ చేసి చూడండి",
    title: "ముహూర్త సమయం తెలుసుకోవడానికి స్క్రాచ్ చేయండి",
    label: "ముహూర్తం",
    time: "తెల్లవారుజాము 3:18",
    note: "23 డిసెంబర్ రాత్రి · 24 డిసెంబర్ తెల్లవారుజాము",
    cover: "✨ స్క్రాచ్ చేయండి ✨",
    hint: "వేలితో మెల్లగా రుద్దండి",
  },

  venue: {
    eyebrow: "వివాహ వేదిక & దారి",
    title: "శ్రీ ప్రసన్న విఘ్నేశ్వర ఫంక్షన్ హాల్",
    address: "కాకినాడ రోడ్, రామచంద్రపురం, ఆంధ్రప్రదేశ్",
    times: "ముహూర్తం: తెల్లవారుజాము 3:18 · 23 డిసెంబర్ రాత్రి (గురువారం, 24 డిసెంబర్ తెల్లవారుజాము)",
    mapsLabel: "📍 గూగుల్ మ్యాప్స్‌లో తెరవండి",
    calendarLabel: "📅 క్యాలెండర్‌లో సేవ్ చేయండి",
    calendar: {
      summary: "లోకేష్ & రాజీ వివాహం",
      location: "శ్రీ ప్రసన్న విఘ్నేశ్వర ఫంక్షన్ హాల్, కాకినాడ రోడ్, రామచంద్రపురం",
      description: "ముహూర్తం: తెల్లవారుజాము 3:18, 23 డిసెంబర్ రాత్రి (24 డిసెంబర్ తెల్లవారుజాము).",
    },
  },

  receptionVenue: {
    eyebrow: "రిసెప్షన్ వేదిక & దారి",
    title: "ఛాంబర్ ఆఫ్ కామర్స్ ట్రస్ట్",
    address: "గౌతమి ఘాట్ రోడ్, త్యాగరాజ నగర్, రాజమహేంద్రవరం, ఆంధ్రప్రదేశ్",
    times: "విందు & రిసెప్షన్: 25 డిసెంబర్, ఉదయం 10:00 నుండి",
    mapsLabel: "📍 గూగుల్ మ్యాప్స్‌లో తెరవండి",
    calendarLabel: "📅 క్యాలెండర్‌లో సేవ్ చేయండి",
    calendar: {
      summary: "లోకేష్ & రాజీ రిసెప్షన్",
      location: "ఛాంబర్ ఆఫ్ కామర్స్ ట్రస్ట్, గౌతమి ఘాట్ రోడ్, రాజమండ్రి",
      description: "విందు & రిసెప్షన్, 25 డిసెంబర్, ఉదయం 10:00 నుండి.",
    },
  },

  thanks: {
    title: "శుభాభినందనలతో",
    text: "మా జీవితంలో భాగమై, ఈ ప్రయాణాన్ని మధురంగా మార్చిన కుటుంబ సభ్యులు & బంధుమిత్రులందరూ",
    blessingsLabel: "✨ ఆశీర్వదించండి",
    shareLabel: "📲 స్నేహితులతో పంచుకోండి",
    copiedLabel: "✅ లింక్ కాపీ అయింది",
    footer: "లోకేష్ & రాజీ",
    share: {
      title: "లోకేష్ & రాజీ | వివాహ ఆహ్వానం",
      text: "లోకేష్ & రాజీ వివాహానికి మీకు సాదర ఆహ్వానం — 23 డిసెంబర్ 2026 రాత్రి (ముహూర్తం తెల్లవారుజాము 3:18, 24 డిసెంబర్), శ్రీ ప్రసన్న విఘ్నేశ్వర ఫంక్షన్ హాల్, రామచంద్రపురం. రిసెప్షన్: 25 డిసెంబర్, ఉదయం 10:00 నుండి, ఛాంబర్ ఆఫ్ కామర్స్ ట్రస్ట్, రాజమండ్రి.",
    },
  },

  dock: { invite: "💌 ఆహ్వానం", bridge: "🌉 వంతెన" },
  countdownLabels: ["రోజులు", "గంటలు", "నిమిషాలు", "సెకన్లు"],
};
