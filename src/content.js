// Edit every piece of text, date, link and photo path here.
export const content = {
  // COLOUR THEME — change this ONE word to switch the look of the whole site:
  //   "rose-light" = soft blush page, berry-rose card with rose-gold (lighter glossy look)
  //   "rose"       = wine / plum with rose-gold (softened dark look)
  //   "royal"      = deep sapphire blue with gold (royal look)
  //   "classic"    = white & gold (original look)
  theme: "royal",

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
    groom: {
      initial: "", photo: "/images/groom.jpeg", role: "THE GROOM",
      name: "Chi. Thotakura Lokesh", rel: "S/O",
      parents: ["Sri Thotakura Srinivas", "& Smt. Thotakura Subba Laxmi"],
    },
    bride: {
      initial: "", photo: "/images/bride.jpeg", role: "THE BRIDE",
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
