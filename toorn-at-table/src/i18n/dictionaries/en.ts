import type { Dictionary } from "../types";

/**
 * English copy. The canonical voice, translated from the May 2026
 * brand bible. Spanish and Dutch dictionaries mirror this structure
 * key-for-key (enforced by the Dictionary type).
 */

export const en: Dictionary = {
  nav: {
    aboutNick: "About Nick",
    services: "Services",
    travels: "Travels",
    cookbook: "Cookbook",
    tastingMenu: "Tasting menu",
    events: "Events",
    theTable: "To your door",
    reviews: "Reviews",
    contact: "Contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  languageSwitcher: {
    label: "Language",
  },
  hero: {
    establishedLine: "Private chef · Marbella & Costa del Sol",
    ctaPlan: "Plan your evening",
    ctaMarbella: "Private chef Marbella: prices",
    tagline:
      "An eye for light. Years in uniform. A Michelin kitchen for the precision. One table in the sun, and that's it.",
    handwrittenNote: "real food, by hand, to your table",
    scrollCue: "scroll",
  },
  about: {
    eyebrow: "Chapter 01 · About Nick",
    headlineLine1: "A kitchen,",
    headlineLine2: "a camera,",
    headlineLine3: "a new table.",
    body1:
      "I'm Nick. Thirty-six. Born in Zwolle, childhood split across Belgium and Germany, school finished in Groningen. The kitchen found me late. Three years with the Royal Marechaussee first. Then a year volunteering in Gambia.",
    body2:
      "Twenty-six before I went all in. Started on the cold side of a kitchen. Then a year in the patisserie at Bord'eau, Hotel de L'Europe, under Bas van Kranen. The year that taught me what discipline looks like. The camera came earlier, eighteen. Same discipline, different tool.",
    body3:
      "Since 2023 I cook privately on the Costa del Sol. Uniform discipline. Michelin precision. Andalusian calm. All of it at one table. Real food, by hand.",
    chip1: "Michelin-trained · Bord'eau, Amsterdam",
    chip2: "Portrait and street photographer",
    chip3: "Private chef since 2023",
    portraitCaption: "Nick Toorn · 36",
  },
  timeline: {
    eyebrow: "Chapter 02 · The Timeline",
    title:
      "How a Dutch kitchen kid ended up at a table in Andalucía.",
    chapterPrefix: "Chap.",
    swipeHint: "Swipe through the chapters",
  },
  marginalia: {
    warningPrefix: "heads up ",
    wrongPrefix: "went wrong ",
  },
  services: {
    eyebrow: "Services · What you can book",
    title: "Four ways to sit at the table.",
    intro:
      "Private dinners from €185 per guest, groceries and VAT included. Everything is bespoke. The shape is below; we'll work out the details together.",
    cards: {
      privateDinner: {
        eyebrow: "At your table",
        title: "Private dinner",
        body:
          "I cook at your home or villa. One evening, one table, one menu we agree on in advance. From shopping to plating to clean-up. You welcome your guests and hold your glass.",
        cta: "Plan an evening",
      },
      villaTakeover: {
        eyebrow: "A resident chef for a week",
        title: "Villa takeover",
        body:
          "A full week on location. Dinners, and lunches or breakfasts if you like. I move with the rhythm of the group: one night raw fire, another an Italian village menu, everything straight from the market.",
        cta: "Book a week",
      },
      workshops: {
        eyebrow: "Hands-on at my pace",
        title: "Cooking workshops",
        body:
          "Small group, your kitchen or mine. One dish or a full line-up, always following the seasons. What I teach you: technique above all. A strong foundation makes every dinner better.",
        cta: "Ask about it",
      },
      events: {
        eyebrow: "Organised by Nick",
        title: "Own events",
        body:
          "Dinners I host myself: a fire-pit evening on a finca, an olive-grove table, a Dining under the Stars on the beach. Open booking, small group, a different setting each time.",
        cta: "See the agenda",
      },
    },
  },
  stats: {
    countriesLabel: "Countries visited",
    countriesSubline: "From San Sebastián to Tokyo.",
    yearsLabel: "Years in the trade",
    yearsSubline: "Since I was twenty-six. Not a year earlier.",
    tablesLabel: "Tables per month",
    tablesSubline: "Kept small, on purpose.",
  },
  travel: {
    eyebrow: "Chapter 03 · Travels",
    title: "27 stamps, 27 kitchens that taught me something.",
    intro:
      "Tap any stamp for the story. Every kitchen had its lesson. Every plate left a mark.",
    emptyState: "No travel stamps yet. Coming soon.",
    legendTotal: "{count} stamps · {featured} stories",
    legendWithStory: "with story",
    legendVisited: "visited only",
    tapHint: "Tap to read",
    overlayPlaceholder:
      "I've been there. The story is on its way. Nick is working on a short blog about this place.",
    overlayEyebrow: "Travels",
    cursorReadStory: "Read story",
    stampAlt: "{name} travel stamp",
    visitedInYear: ", visited {year}",
  },
  cookbookTeaser: {
    eyebrow: "Straight from the kitchen",
    title: "A taste of what I cook.",
    cta: "See the full cookbook",
  },
  cookbook: {
    eyebrow: "Chapter 04 · The Cookbook",
    title: "Recipes I make at home. Honest produce, simple technique, Spanish sun.",
    intro:
      "A small, growing cookbook. Pick one for an evening, cook for someone you love, pour something I think pairs well.",
    filtersCategory: "Category",
    filtersSeason: "Season",
    categoryAll: "All",
    categoryStarter: "Starter",
    categoryMain: "Main",
    categorySide: "Side",
    categoryDessert: "Dessert",
    categoryDrink: "Drink",
    categoryBasic: "Basic",
    seasonAll: "Year-round",
    seasonSpring: "Spring",
    seasonSummer: "Summer",
    seasonAutumn: "Autumn",
    seasonWinter: "Winter",
    resultsOne: "recipe",
    resultsMany: "recipes",
    noResults: "No recipes for that combination. Try a different filter.",
    overlayIngredients: "Ingredients",
    overlayMethod: "Method",
    overlayTotalTime: "Total time",
    overlayServes: "Serves",
    overlayServesUnit: "people",
    overlayDifficulty: "Difficulty",
    overlayPairing: "Pair with",
    cursorOpen: "Open recipe",
    share: "Share",
    shareCopied: "Link copied",
    appLink: "Put the cookbook on your phone",
    menuBrowse: "Browse with filters",
  },
  areas: {
    eyebrow: "Private chef · Costa del Sol",
    faqTitle: "Asked a lot",
    otherAreas: "Also at tables in",
    whereICook: "Where I cook",
  },
  cookbookApp: {
    metaTitle: "Cookbook",
    metaDescription:
      "The cookbook of a Michelin-trained private chef. Real recipes on your phone, working offline at the stove.",
    eyebrow: "The cookbook · In your pocket",
    title: "A cookbook that lives on your phone.",
    intro:
      "Every recipe I publish, in one place. Put it on your home screen, save it offline, and it's there when you're at the stove with wet hands and no signal.",
    installEyebrow: "Get the app",
    installTitle: "Put it on your phone",
    installBody:
      "No app store, nothing to pay. It installs straight from the browser and opens like any other app.",
    installButton: "Install the cookbook",
    installedNote: "You're cooking from the app. Good.",
    iosSteps: [
      "Open this page in Safari",
      "Tap the share button",
      "Tap 'Add to Home Screen'",
    ],
    offlineTitle: "Take it off the grid",
    offlineBody:
      "Save every recipe to your phone. Markets with no signal, kitchens with thick walls, planes. The book keeps working.",
    offlineButton: "Save all recipes offline",
    offlineSaving: "Saving recipes…",
    offlineDone: "All recipes saved. Cook anywhere.",
    offlineError: "That didn't work. Check your connection and try again.",
    backToSite: "Back to the full site",
  },
  events: {
    eyebrow: "Chapter 05 · Events",
    title: "Nights at the table.",
    intro:
      "A look at the events I cook across the Costa del Sol, from private tables to open dinners. See one you like the shape of? Tell me what you have in mind, and we build your own.",
    emptyState:
      "No events to show yet. Sign up to the newsletter to hear about the next one first.",
    soldOut: "Sold out",
    onRequest: "On request",
    spotsSuffix: "spots",
    spotsAvailable: "available",
    openLabel: "Open",
    bookCta: "Reserve a seat",
    responseTime: "Reply within 24 hours",
    soldOutNote: "Sold out. Sign up for the newsletter for the next one",
    overlayEyebrow: "Event",
    overlayLocation: "Location",
    overlayCity: "City",
    overlayPricePer: "Price p.p.",
    overlaySpots: "Spots",
    overlayMax: "max",
    overlayFrom: "from",
    cursorBook: "Book seat",
    cursorSoldOut: "Sold out",
    pastLabel: "Past night",
    guests: "guests",
    pastNote: "A night that already happened. Want one like it?",
    pastCta: "Plan a night like this",
  },
  closing: {
    eyebrow: "Interlude",
    quoteLine1: "Real food, by hand,",
    quoteLine2: "to your table.",
    signature: " Nick",
    ctaIntro: "Want to sit at the table?",
    ctaButton: "Plan a dinner",
    ctaNote: "Reply within 24 hours",
  },
  contact: {
    eyebrow: "Chapter 06 · At the table",
    title: "Tell me what you have in mind. I'll think with you within a day.",
    intro:
      "A private dinner at home. A villa week. A birthday. Something else entirely. It all fits, as long as the table matters. The more you tell me, the sharper the first proposal.",
    directEyebrow: "Direct",
    directPhone: "Phone",
    directWhatsApp: "WhatsApp",
    directBase: "Base",
    baseValue: "Costa del Sol, Spain",
    form: {
      nameLabel: "Your name *",
      emailLabel: "Email *",
      phoneLabel: "Phone (optional)",
      typeLabel: "What do you have in mind? *",
      typePlaceholder: "Choose a type",
      types: {
        privateDinner: "Private dinner at home",
        villaTakeover: "Villa takeover (multiple days)",
        eventTicket: "Seat at an open event",
        other: "Something else",
      },
      dateLabel: "Date (if you have one)",
      guestsLabel: "Number of guests",
      locationLabel: "Location / city",
      locationPlaceholder:
        "e.g. Marbella, our villa in Estepona, an Airbnb in Mijas…",
      messageLabel: "What's the occasion? *",
      messagePlaceholder:
        "What's the occasion, who is it for, what are you hoping for, any dietary notes, a budget if you have one…",
      submit: "Send request",
      submitting: "Sending…",
      privacyNote: "We only keep your details to reply to your request.",
      errors: {
        nameRequired: "Please enter your name.",
        emailRequired: "Please enter a valid email address.",
        typeRequired: "Choose what kind of evening you're after.",
        messageRequired:
          "Write a few sentences about what you want. The occasion, the number of guests, the location.",
        guestsRange: "Enter a number between 1 and 200.",
        dateInvalid: "That date isn't valid.",
        backendDown:
          "Couldn't send automatically. Mail me directly at info@studiotoorn.com or call +34 607 143 631.",
      },
      success:
        "Thank you. Your request is in. I'll reply within 24 hours. Check your inbox for the confirmation.",
    },
    cursorSubmit: "Send",
    cursorReserve: "Reserve",
  },
  footer: {
    newsletterEyebrow: "Letter from the kitchen",
    newsletterTitle:
      "One note a month about what I'm cooking, where I'm cooking, and what's coming.",
    newsletterBody:
      "No spam, one click to unsubscribe, a small recipe in each letter. Confirmation lands in your inbox.",
    newsletterPlaceholder: "your@email.com",
    newsletterButton: "Sign up",
    newsletterStatusBanners: {
      ok: "Confirmed. Welcome to the list.",
      invalid: "That confirmation link doesn't work (anymore).",
      error: "Couldn't confirm. Try again in a moment.",
    },
    newsletterMessages: {
      backendDown:
        "Newsletter is still being wired up. Email me at info@studiotoorn.com to be added now.",
      invalidEmail: "Please enter a valid email address.",
      genericError:
        "Something went wrong on our side. Try again or email me directly.",
      alreadySubscribed: "You're already on the list. Thank you!",
      checkInbox: "Check your inbox. I just sent a confirmation link.",
      thanks: "Thank you. You're on the list.",
    },
    brandEyebrow: "TOORN at table",
    brandLine1: "Private chef",
    brandLine2: "Costa del Sol",
    contactEmail: "info@studiotoorn.com",
    contactPhone: "+34 607 143 631",
    sitemapKookboek: "Cookbook",
    sitemapEvents: "Events",
    sitemapContact: "Contact",
    sitemapAbout: "About Nick",
    copyright: "All rights reserved.",
    madeWith: "Made with love on the Costa del Sol.",
  },
  preloader: {
    loadingMessage: "Setting the table",
    locationCaption: "Costa del Sol · Private chef",
    ariaLabel: "TOORN at table. Setting the table",
  },
  gallery: {
    eyebrow: "Interlude · In the kitchen",
    title: "What it looks like when the night runs.",
    intro:
      "Moments from past tables. Plates, fires, hands, views. Click to see them big.",
    cursorOpen: "Open photo",
    cursorClose: "Close",
    cursorPrev: "Previous",
    cursorNext: "Next",
  },
  testimonials: {
    eyebrow: "At the table · Guests",
    title: "What it's like to sit down.",
    intro:
      "A handful of evenings, in the words of the people who were there. Every quote real, shown with the guest's blessing.",
    tablesServed: "private tables",
    cta: "Plan your evening",
    invitation: "And yours? The next table is open.",
  },
  seo: {
    homeTitle: "Private chef Marbella & Costa del Sol · TOORN at table",
    homeDescription: "Private chef in Marbella and across the Costa del Sol. Michelin-trained Nick Toorn cooks private dinners, villa weeks and workshops at your table.",
    ogTitle: "TOORN at table · Art on a plate",
    ogDescription: "Michelin-trained precision, Andalusian sun. Real food, by hand, to your table.",
    privacyDescription: "What data TOORN at table collects, why, who else sees it and how to get it back. The full GDPR privacy notice.",
    termsDescription: "How booking a private dinner, villa week, workshop or event with TOORN at table works: payment, cancellation, allergies and applicable law.",
  },
  reviews: {
    metaTitle: "Leave a review",
    metaDescription:
      "Cooked for by Nick Toorn? Leave a review, give it stars and add your photos from the night. Every review is checked against my bookings before it goes online.",
    eyebrow: "Guest book",
    title: "Leave your mark on the table.",
    intro:
      "You sat at one of my tables. Tell me how it was, honestly. Stars, a few lines, and if you took photos, add up to three. They turn into polaroids right here, before they're even sent.",
    verification:
      "I read every review myself before it goes online, and check it against my bookings. Everything you'll find on this site comes from someone I actually cooked for.",
    nameLabel: "Your name",
    namePlaceholder: "Charlotte M.",
    nameHint: "Shown with your review. A first name and an initial is perfect.",
    emailLabel: "Email",
    emailHint: "Never published. Only so I can match your review to your booking.",
    occasionLabel: "The occasion",
    occasionPlaceholder: "Birthday dinner for twelve",
    locationLabel: "Where",
    locationPlaceholder: "Marbella",
    dateLabel: "Date of the dinner",
    ratingLabel: "Your rating",
    ratingWords: ["Disappointing", "Not quite", "Good", "Great night", "Unforgettable"],
    starLabel: "{n} out of 5 stars",
    reviewLabel: "Your review",
    reviewPlaceholder:
      "What stayed with you? The food, the night, the moment someone went quiet over a plate.",
    photosLabel: "Photos from the night",
    photosHint:
      "Up to three. Each one becomes a polaroid on the spot. Write something on it if you like.",
    addPhoto: "Add a photo",
    addPhotoSub: "Straight from your phone is fine",
    processing: "Developing…",
    removePhoto: "Remove photo",
    captionLabel: "Caption",
    captionPlaceholder: "Write on the polaroid",
    consentLabel:
      "I'm happy for my name, review and photos to be published on toornattable.com, and anyone recognisable in my photos is fine with that too.",
    submit: "Send my review",
    submitting: "Sending…",
    successTitle: "Thank you. Really.",
    successBody:
      "Your review is with me now. I read every one myself, and once it's checked it goes up on the site.",
    successPhotos: "Your polaroids came out like this:",
    footerLink: "Leave a review",
    eventLink: "Were you at this table? Leave a review",
    errors: {
      name: "Tell me your name, even just a first name.",
      email: "I need a valid email to match your review to a booking.",
      rating: "Give it some stars first.",
      review: "A few more words, please. A sentence or two at least.",
      consent: "Please tick the box so I'm allowed to publish your review.",
      photoType: "That file isn't a photo I can read. Try a JPG or PNG.",
      photoSize: "That photo is too big. Pick one under 30 MB.",
      photoFailed: "That photo didn't develop. Try another one.",
      tooMany: "Three photos at most. Pick your best ones.",
      generic:
        "Something went wrong sending your review. Try again, or send it to info@studiotoorn.com.",
    },
  },
  faq: {
    eyebrow: "Before you write · Questions",
    title: "The things people ask first.",
    intro:
      "Straight answers, so you know where you stand before you send a word.",
    items: [
      {
        q: "What does it cost?",
        a: "A private dinner starts at €185 per guest, and VAT and the groceries are always included. Everything is bespoke, so the courses and the ingredients set the final number. Tell me the shape of your evening and I send a first proposal, with a price, within a day. No surprises after that.",
      },
      {
        q: "Where do you cook?",
        a: "At your home or villa across the Costa del Sol. Marbella, Estepona, Sotogrande, Benahavís, Mijas, Málaga and around. Further afield on request.",
      },
      {
        q: "Allergies and diets?",
        a: "Tell me at booking and I build the menu around them. If a guest has an allergy I can't safely guarantee around, I'll tell you straight rather than risk it.",
      },
      {
        q: "Do I need to prepare anything?",
        a: "No. Shopping, cooking, plating, clean-up, all mine. You welcome your guests and hold your glass. You wake to a kitchen cleaner than you left it.",
      },
      {
        q: "How do I book, and how far ahead?",
        a: "Send the shape of it through the form, WhatsApp or email. I reply within a day with a proposal. The date is firm once you accept in writing and pay the deposit. Popular dates go early, so sooner is safer.",
      },
      {
        q: "Deposit and payment?",
        a: "Thirty percent on confirmation, the rest within a week of the dinner. Bank transfer or card. You get a proper invoice from my Spanish company, Content Angels Agency SL.",
      },
      {
        q: "What if plans change?",
        a: "You can move the date once at no cost up to 14 days before. The full cancellation terms are written in plain words on the booking terms page.",
      },
      {
        q: "Are you insured?",
        a: "Yes. I carry professional liability insurance for the cooking work. Years in a Michelin kitchen taught me that hygiene and safety are not optional.",
      },
      {
        q: "Which languages do you speak?",
        a: "English, Spanish and Dutch. The evening runs in whatever your table, and your staff, are most comfortable with.",
      },
    ],
  },
  theEvening: {
    eyebrow: "The evening · What a night is",
    title: "A night at your table.",
    intro:
      "Not a delivery, not a buffet. One menu, built for the people in the room, cooked in front of them.",
    flowHeading: "How the night runs",
    flow: [
      {
        title: "We talk it through",
        body: "Before anything, we shape the night together. The table, the people, what they love and what they won't touch.",
      },
      {
        title: "I shop that morning",
        body: "Market in the morning, whatever stands out that day. The menu finishes itself at the stall, not a week before.",
      },
      {
        title: "Open kitchen, your home",
        body: "I cook in full view. No hiding behind a door. The kitchen is part of the evening, not a back room.",
      },
      {
        title: "Course after course, your pace",
        body: "Nothing rushed. The night moves with the table, not a clock. We stop when you're full, not before.",
      },
      {
        title: "You wake to a clean kitchen",
        body: "Shopping, plating, clean-up. You hold your glass and welcome your guests. I handle the rest.",
      },
    ],
    menuHeading: "A sample evening",
    menuNote:
      "An example, not a fixed card. Every menu is built around your table and the morning market.",
    lightsNote: "the lights go down",
    cta: "Plan your evening",
    courses: {
      aperitivo: "To start",
      starter: "Starter",
      sea: "From the sea",
      main: "Main",
      dessert: "To finish",
    },
  },
  theTable: {
    serviceName: "Toorn to your door",
    teaserEyebrow: "This week · Arroyo de la Miel",
    teaserSpotsLeft: "spots left",
    teaserSoldOut: "Sold out this week",
    teaserDeliveryPrefix: "Delivered",
    teaserCta: "See this week's menu",
    metaTitle: "Toorn to your door · Arroyo de la Miel",
    metaDescription:
      "Fine dining delivered to your door in Arroyo de la Miel. One new menu every week, cooked fresh, cash on delivery. Order up to two days ahead.",
    heroEyebrow: "Toorn to your door · Arroyo de la Miel",
    heroTitle: "Fine dining to your door.",
    heroIntro:
      "One new menu every week, cooked fresh and brought to your door in Arroyo de la Miel. Order up to two days ahead, pay cash at the door.",
    menuEyebrow: "This week's menu",
    perPerson: "per person",
    deliveryDayLabel: "Delivery",
    orderByLabel: "Order by",
    spotsLeftLabel: "spots left",
    soldOutLabel: "Sold out this week",
    allergensLabel: "Allergens",
    howEyebrow: "How it works",
    howTitle: "Door to table, every week.",
    steps: [
      {
        title: "A new menu every week",
        body: "I post the week's menu early. One menu, cooked once, done properly.",
      },
      {
        title: "Order up to two days ahead",
        body: "Tell me how many portions and where. Orders close two days before delivery.",
      },
      {
        title: "I cook it fresh",
        body: "Everything made the day it goes out. No reheating, no shortcuts.",
      },
      {
        title: "To your door, pay cash",
        body: "I bring it to your door in Arroyo de la Miel. You pay cash when it lands.",
      },
    ],
    areaEyebrow: "Where I deliver",
    areaTitle: "Arroyo de la Miel only.",
    areaBody:
      "This is the local table. I deliver inside Arroyo de la Miel, nothing further. Living here or just visiting both count, as long as you have an address in town.",
    form: {
      eyebrow: "Order",
      title: "Get this week's menu.",
      intro:
        "Fill this in and I confirm by WhatsApp within the day. Payment is cash at the door.",
      nameLabel: "Your name",
      phoneLabel: "Phone (WhatsApp)",
      emailLabel: "Email",
      emailOptional: "optional",
      addressLabel: "Delivery address",
      addressHint: "We only deliver within Arroyo de la Miel.",
      portionsLabel: "Number of portions",
      timeLabel: "Preferred delivery time",
      timePlaceholder: "e.g. around 19:00",
      allergiesLabel: "Allergies or notes",
      totalLabel: "Total",
      cashNote: "Payment is cash on delivery.",
      submit: "Send order",
      submitting: "Sending...",
      success: "Got it. I'll confirm by WhatsApp within the day.",
      closedTitle: "Ordering is closed for this week.",
      closedBody: "The next menu goes up early next week. Check back then.",
      errors: {
        nameRequired: "Your name, please",
        phoneRequired: "A phone number, so I can confirm",
        addressRequired: "An address in Arroyo de la Miel",
        portionsRange: "Between 1 and the spots left",
        backendDown: "Something went wrong. Try again, or message me on WhatsApp.",
      },
    },
    faqEyebrow: "Good to know",
    faqTitle: "Quick questions.",
    faqItems: [
      {
        q: "Do you deliver to me?",
        a: "Only inside Arroyo de la Miel. If you have an address in town, resident or visitor, you are in.",
      },
      {
        q: "How do I pay?",
        a: "Cash at the door when I deliver. No cards, no transfers, no apps.",
      },
      {
        q: "When do orders close?",
        a: "Two days before delivery. After that the week is locked so I can shop and cook properly.",
      },
      {
        q: "What if it says sold out?",
        a: "I cap each week so the food stays right. Sold out means full. The next menu goes up early next week.",
      },
      {
        q: "Allergies?",
        a: "Tell me in the order notes. I work around what I safely can and tell you straight if I cannot.",
      },
    ],
  },
  nudge: {
    message: "Got a night in mind?",
    cta: "Let's talk",
    dismiss: "Close",
  },
  marquee: {
    primary: [
      "Costa del Sol",
      "Open kitchen",
      "Long tables",
      "Local produce",
      "One guest at a time",
    ],
    secondary: [
      "Private dinners",
      "Villa takeovers",
      "Birthdays",
      "Once-in-a-lifetime moments",
      "Bookings open",
    ],
  },
  cookies: {
    eyebrow: "Cookies",
    body: "We use cookies to count how many people land on the site and which pages they read. Nothing more. Accept and we see the totals. Reject and we don't.",
    linkLabel: "Read the full privacy notice",
    accept: "Accept",
    reject: "Reject",
  },
  legal: {
    columnHeading: "Legal",
    privacyLabel: "Privacy",
    termsLabel: "Terms",
  },
  privacy: {
    eyebrow: "Privacy notice",
    title: "What we know about you, and what we don't.",
    lastUpdated: "Last updated: 30 December 2026",
    intro:
      "Short version: we use this site to talk to people who might want a private dinner. We don't sell data. We don't share it with advertisers. We use the minimum we need to write you back and to know how many visitors find the site. Long version below.",
    sections: [
      {
        heading: "Who's behind this site",
        body: [
          "TOORN at table is run by Nick Toorn, working as a private chef from the Costa del Sol, Spain. For any privacy question or request you can reach me at info@studiotoorn.com or by phone on +34 607 143 631.",
          "The data controller for everything described below is my company, Content Angels Agency SL, NIF B75910182, Calle Sonsoles 16, 29631 Benalmádena, Málaga, Spain. Your message still comes to me personally.",
        ],
      },
      {
        heading: "What you give me",
        body: [
          "Contact form: name, email, optional phone, the date and shape of what you're planning, and whatever you write in the message. I use this to reply to you and to draft a first proposal.",
          "Newsletter: just your email and the language you read the site in. I use it to send the very occasional dispatch and nothing else.",
          "Reviews: the name you want shown, your email, your rating and review, and optionally the occasion, place, date and up to three photos. Your photos are turned into polaroids in your own browser before anything is sent. Your email is never published; it is only there so I can match your review to a booking. Name, review and photos are published only after I have checked them, and only with your consent.",
          "I never ask for payment details on this site. Any invoicing happens through separate channels once a booking is firm.",
        ],
      },
      {
        heading: "What the site collects on its own",
        body: [
          "Analytics: I use Google Analytics 4 to count visits and see which sections people read. It only runs after you click Accept on the cookie banner. If you reject, no analytics cookie is set and no events are logged. IP addresses are anonymised before they reach Google.",
          "Server logs: my hosting provider, Netlify, keeps short-term access logs for security and performance, the same way every web host does. These are not used to profile you.",
        ],
      },
      {
        heading: "Who else sees this",
        body: [
          "Netlify hosts the site and processes every form submission (contact, booking, newsletter and reviews). Their EU servers handle the data. Their privacy notice: netlify.com/privacy.",
          "Google Analytics receives anonymised visit data only after consent. Their privacy notice: policies.google.com/privacy.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "Contact form replies live in my inbox for as long as a conversation is active, plus a year afterwards in case you book again. Then they go.",
          "Newsletter signups stay until you unsubscribe.",
          "Published reviews stay on the site until you ask me to take them down; one email is enough. Reviews I don't publish are deleted.",
          "Analytics data is kept for 14 months in Google Analytics, the shortest setting they offer.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under the EU GDPR you can ask me to: show you what I have on you, correct anything that's wrong, delete it, send it to you in a portable format, or stop processing it. Email info@studiotoorn.com and I will respond within thirty days.",
          "If you think I've handled your data badly you can also complain to your national data-protection authority. For Spain that's the AEPD (aepd.es); for the Netherlands the AP (autoriteitpersoonsgegevens.nl).",
        ],
      },
      {
        heading: "Changes",
        body: [
          "If this notice changes in any way that matters, the date at the top updates and the change appears in the next newsletter. Small typo fixes don't.",
        ],
      },
    ],
    contactNote:
      "Questions about anything above? Write to info@studiotoorn.com or call +34 607 143 631.",
  },
  terms: {
    eyebrow: "Terms",
    title: "How a booking works, in plain words.",
    lastUpdated: "Last updated: 30 December 2026",
    intro:
      "These are the working rules between you and me when you book a dinner, a villa week, a workshop, or seats at one of my own events. They're written so you can read them once and know where you stand.",
    sections: [
      {
        heading: "The service",
        body: [
          "I'm Nick Toorn, working as a private chef from the Costa del Sol. I cook private dinners at your home or villa, longer in-residence weeks, small workshops, and the open-booking dinners I host myself. Everything is bespoke. There is no fixed menu. A private dinner starts at €185 per guest, groceries and VAT included, drinks and tableware not included; the written proposal states the exact price.",
        ],
      },
      {
        heading: "Booking and confirmation",
        body: [
          "Send me the rough shape of what you're planning via the contact form, WhatsApp, or email. I reply within 24 hours with a first proposal: menu direction, timing, a price.",
          "A booking is firm only after you accept the proposal in writing and pay the deposit. Until then nothing is held in my calendar.",
        ],
      },
      {
        heading: "Payment",
        body: [
          "Standard split: 30% deposit on confirmation, the remainder within seven days of the dinner. For weeks at a villa or larger formats we agree the schedule together up front.",
          "Payments are by bank transfer or, on request, by card. Invoices are issued by my Spanish company, Content Angels Agency SL (NIF B75910182, Benalmádena, Málaga).",
        ],
      },
      {
        heading: "Changes and cancellation",
        body: [
          "You can move the date once at no cost up to 14 days before the booking, subject to my calendar.",
          "Cancellation more than 30 days out: full refund of the deposit minus already-purchased perishables. Between 14 and 30 days: 50% refund of the deposit. Inside 14 days: the deposit is not refundable, since the produce is bought and the slot is held.",
          "If I have to cancel for any reason on my end, you get the full deposit back. That has not happened yet and I plan to keep it that way.",
        ],
      },
      {
        heading: "Allergies and diet",
        body: [
          "Tell me about any allergies, intolerances, or strong dietary preferences when you book. I'll work them in or, if a guest has a severe allergy I can't safely guarantee around, I'll tell you straight rather than risk it.",
          "If allergies aren't disclosed at booking and only surface on the night, I do what I can but can't take responsibility for an outcome there.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "I carry professional liability insurance for the cooking work itself. Beyond that, I'm not liable for: guests' alcohol consumption, anything that happens outside the agreed service window, damage to property caused by a guest, or losses that are reasonably outside my control.",
        ],
      },
      {
        heading: "Force majeure",
        body: [
          "Either side can postpone without penalty if something genuinely outside our control gets in the way: a serious illness, a transport strike, a government order, a natural event. We'll re-book to the next workable date.",
        ],
      },
      {
        heading: "Applicable law",
        body: [
          "These terms are governed by Spanish law. Any dispute we can't resolve amicably will be settled by the courts of Málaga, Spain.",
        ],
      },
    ],
    contactNote:
      "Anything here that needs more clarity? Write to info@studiotoorn.com or call +34 607 143 631 and I'll explain.",
  },
};
