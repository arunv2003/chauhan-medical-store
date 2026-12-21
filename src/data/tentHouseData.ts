import type {
  TentService,
  TentServiceCategory,
  TentEventShowcase,
  CustomerReview,
  GalleryPhoto,
} from "@/types";

export const GROUP_CONTACT = {
  groupName: "Chauhan Business Group",
  tagline: "Better Health... Bigger Celebrations...",
  address: "Paremnagar, Kasia, District Kushinagar, Uttar Pradesh - 274402",
  phone: "+91 96215 82325",
  whatsappNumber: "919621582325",
  email: "info@chauhankushinagar.in",
  pharma: {
    name: "CHAUHAN PHARMA",
    phone: "+91 96215 82325",
    whatsappNumber: "919621582325",
    email: "pharma@chauhankushinagar.in",
    hours: "Mon – Sun: 8:00 AM – 10:00 PM",
  },
  tentHouse: {
    name: "CHAUHAN TENT HOUSE",
    phone: "+91 96215 82325",
    whatsappNumber: "919621582325",
    email: "events@chauhankushinagar.in",
    hours: "Mon – Sun: 9:00 AM – 9:00 PM (24/7 Event Support)",
  },
};

export const TENT_SERVICE_CATEGORIES: TentServiceCategory[] = [
  "Tent & Infrastructure",
  "Wedding Services",
  "Event Services",
  "Catering & Dining",
  "Lighting & Sound",
];

export const TENT_SUB_SERVICES: Record<TentServiceCategory, string[]> = {
  "Tent & Infrastructure": [
    "Wedding Tents",
    "Waterproof Tents",
    "German Hanger Tents",
    "VIP Tents",
    "Shamiana",
    "Canopy",
    "Pagoda Tents",
    "Chairs",
    "Tables",
    "Sofa Sets",
    "Dining Arrangements",
  ],
  "Wedding Services": [
    "Wedding Decoration",
    "Stage Decoration",
    "Mandap Decoration",
    "Bride & Groom Entry Decoration",
    "Wedding Lighting",
    "Floral Decoration",
    "Reception Decoration",
    "Haldi Decoration",
    "Mehndi Decoration",
    "Engagement Decoration",
  ],
  "Event Services": [
    "Birthday Party Decoration",
    "Anniversary Decoration",
    "Corporate Events",
    "Religious Functions",
    "Festival Events",
    "School & College Functions",
    "Exhibition Setup",
    "Private Parties",
  ],
  "Catering & Dining": [
    "Catering Arrangements",
    "Buffet Setup",
    "Dining Tables",
    "Food Counters",
    "Crockery",
    "Serving Equipment",
  ],
  "Lighting & Sound": [
    "DJ Setup",
    "Sound System",
    "LED Wall",
    "Stage Lighting",
    "Decorative Lighting",
    "Generator Services",
  ],
};

export const TENT_SERVICES: TentService[] = [
  {
    id: "ts-1",
    slug: "german-hanger-waterproof-tents",
    name: "German Hanger & Waterproof Tents",
    category: "Tent & Infrastructure",
    shortDesc:
      "All-weather pillarless German hanger structures, VIP tents, Pagoda tents, Shamiana, and waterproof wedding canopies.",
    fullDesc:
      "Designed for grand weddings, receptions, and large gatherings in Kushinagar, our German hanger and waterproof tents provide spacious, weatherproof comfort with elegant ceiling draping, chandeliers, and VIP lounge seating.",
    image: "/images/tent-german-hanger.jpg",
    capacityOrSpec: "200 to 3,000+ Guests",
    highlights: [
      "100% Waterproof & Wind-Resistant",
      "German Hanger, Pagoda & Shamiana",
      "VIP Sofa Sets, Chairs & Dining Tables",
    ],
    popular: true,
  },
  {
    id: "ts-2",
    slug: "royal-wedding-stage-mandap",
    name: "Royal Wedding Stage & Mandap Decoration",
    category: "Wedding Services",
    shortDesc:
      "Bespoke maroon & gold stage backdrops, floral mandaps, bride & groom entry setups, Haldi, Mehndi, and Reception decor.",
    fullDesc:
      "Transform your wedding rituals into unforgettable royal moments with fresh marigold & rose florals, carved golden pillars, grand Jaimala stages, and themed Haldi, Mehndi, and Engagement setups.",
    image: "/images/tent-stage-mandap.jpg",
    capacityOrSpec: "Custom Theme Designs",
    highlights: [
      "Stage, Mandap & Reception Decor",
      "Bride & Groom Entry Pathways",
      "Haldi, Mehndi & Engagement Themes",
    ],
    popular: true,
  },
  {
    id: "ts-3",
    slug: "corporate-social-event-decoration",
    name: "Birthday, Corporate & Festival Event Setup",
    category: "Event Services",
    shortDesc:
      "Complete event infrastructure and decor for birthdays, anniversaries, corporate meets, religious functions, and exhibitions.",
    fullDesc:
      "Whether it is a joyful birthday party, golden anniversary, school/college annual day, religious katha, or commercial exhibition, we deliver clean, punctual, and well-organized setups.",
    image: "/images/tent-hero-banner.jpg",
    capacityOrSpec: "50 to 2,500+ Guests",
    highlights: [
      "Birthday & Anniversary Themes",
      "Corporate, School & Exhibition Stalls",
      "Religious & Festival Pandals",
    ],
    popular: true,
  },
  {
    id: "ts-4",
    slug: "buffet-catering-dining-arrangements",
    name: "Catering, Buffet & Dining Arrangements",
    category: "Catering & Dining",
    shortDesc:
      "Elegant buffet counters, round dining tables, premium crockery, chafing dishes, and hygienic serving equipment.",
    fullDesc:
      "Impress your guests with spotless buffet layouts, decorative food counters, uniformed service arrangements, and premium crockery & chafing setups tailored for traditional and modern feasts.",
    image: "/images/tent-catering-lighting.jpg",
    capacityOrSpec: "Up to 2,000+ Plates",
    highlights: [
      "Designer Buffet & Food Counters",
      "Round & Banquet Dining Tables",
      "Premium Crockery & Serving Gear",
    ],
    popular: true,
  },
  {
    id: "ts-5",
    slug: "dj-sound-led-wall-lighting",
    name: "DJ Setup, LED Wall & Generator Services",
    category: "Lighting & Sound",
    shortDesc:
      "High-clarity sound systems, DJ consoles, giant LED walls, stage & decorative lighting, and silent backup generators.",
    fullDesc:
      "Keep every celebration vibrant and uninterrupted with crystal-clear audio, dynamic DJ setups, bright LED walls for live wedding feeds, fairy & chandelier lighting, and reliable silent DG generators.",
    image: "/images/tent-hero-banner.jpg",
    capacityOrSpec: "Silent DG + Pro Audio",
    highlights: [
      "Pro DJ Setup & Sound Systems",
      "HD LED Walls & Stage Lighting",
      "24/7 Silent Generator Backup",
    ],
    popular: true,
  },
];

export const TENT_FEATURED_EVENTS: TentEventShowcase[] = [
  {
    id: "ev-1",
    title: "Royal Maroon & Gold Wedding Reception",
    eventType: "Wedding & Reception",
    location: "Kasia, Kushinagar",
    guests: "1,200 Guests",
    image: "/images/tent-stage-mandap.jpg",
    summary:
      "Grand floral Jaimala stage, German hanger dining hall, and crystal chandelier lighting.",
  },
  {
    id: "ev-2",
    title: "All-Weather German Hanger Mahotsav",
    eventType: "German Hanger Setup",
    location: "Paremnagar, Kushinagar",
    guests: "1,800 Guests",
    image: "/images/tent-german-hanger.jpg",
    summary:
      "Waterproof pillarless hanger with VIP sofa lounge, buffet counters, and silent generator power.",
  },
  {
    id: "ev-3",
    title: "Grand Twilight Baraat & Buffet Gala",
    eventType: "Wedding & Catering",
    location: "Padrauna Road, Kushinagar",
    guests: "900 Guests",
    image: "/images/tent-catering-lighting.jpg",
    summary:
      "Designer food counters, warm decorative lighting, DJ floor, and LED wall display.",
  },
];

export const TENT_REVIEWS: CustomerReview[] = [
  {
    id: "tr-1",
    author: "Vikram Pratap Singh",
    location: "Kasia, Kushinagar",
    rating: 5,
    comment:
      "Chauhan Tent House handled my sister's wedding with royal maroon-gold decor and a spotless German hanger. Guests praised every detail!",
    date: "3 weeks ago",
  },
  {
    id: "tr-2",
    author: "Meena & Rajesh Pandey",
    location: "Paremnagar, UP",
    rating: 5,
    comment:
      "Very punctual team! The mandap, Haldi decor, lighting, and catering counters were ready well before time.",
    date: "1 month ago",
  },
  {
    id: "tr-3",
    author: "Principal S. K. Dubey",
    location: "Kushinagar",
    rating: 5,
    comment:
      "Booked their sound system, stage lighting, and waterproof shamiana for our college annual function. Reliable and affordable.",
    date: "2 months ago",
  },
];

export const UNIFIED_GALLERY: GalleryPhoto[] = [
  {
    id: "g-5",
    title: "Chauhan Pharma Pharmacy Counter",
    division: "Chauhan Pharma",
    category: "Pharmacy Store",
    image: "/images/hero-banner.jpg",
  },
  {
    id: "g-1",
    title: "Maroon & Gold Wedding Venue",
    division: "Chauhan Tent House",
    category: "Wedding Venue",
    image: "/images/tent-hero-banner.jpg",
  },
  {
    id: "g-20",
    title: "Prescription & OTC Medicines",
    division: "Chauhan Pharma",
    category: "Medicines",
    image: "/images/prod-paracetamol-500.jpg",
  },
  {
    id: "g-2",
    title: "Floral Jaimala Stage & Mandap",
    division: "Chauhan Tent House",
    category: "Stage & Mandap",
    image: "/images/tent-stage-mandap.jpg",
  },
  {
    id: "g-21",
    title: "Omron BP Monitor & Nebulizer",
    division: "Chauhan Pharma",
    category: "Health Devices",
    image: "/images/prod-omron-devices.jpg",
  },
  {
    id: "g-3",
    title: "Waterproof German Hanger Setup",
    division: "Chauhan Tent House",
    category: "German Hanger",
    image: "/images/tent-german-hanger.jpg",
  },
  {
    id: "g-22",
    title: "Accu-Chek Diabetes Care Kit",
    division: "Chauhan Pharma",
    category: "Diabetes Care",
    image: "/images/prod-accu-chek-kit.jpg",
  },
  {
    id: "g-4",
    title: "Buffet & Decorative Lighting",
    division: "Chauhan Tent House",
    category: "Catering & Lighting",
    image: "/images/tent-catering-lighting.jpg",
  },
  {
    id: "g-23",
    title: "Dabur Chyawanprash & Immunity",
    division: "Chauhan Pharma",
    category: "Ayurvedic Care",
    image: "/images/prod-dabur-chyawanprash.jpg",
  },
  {
    id: "g-9",
    title: "VIP Wedding Stage Sofa & Backdrop",
    division: "Chauhan Tent House",
    category: "Stage Furniture",
    image: "/images/tent-vip-sofa.jpg",
  },
  {
    id: "g-24",
    title: "Himalaya Liv.52 & Herbal Care",
    division: "Chauhan Pharma",
    category: "Ayurvedic Care",
    image: "/images/prod-himalaya-liv52.jpg",
  },
  {
    id: "g-10",
    title: "Copper & Brass Buffet Chafing Dishes",
    division: "Chauhan Tent House",
    category: "Catering Setup",
    image: "/images/tent-buffet-chafers.jpg",
  },
  {
    id: "g-25",
    title: "Ensure Adult & Diabetes Nutrition",
    division: "Chauhan Pharma",
    category: "Nutrition",
    image: "/images/prod-ensure-vanilla.jpg",
  },
  {
    id: "g-11",
    title: "Draped Round Dining & Buffet Table",
    division: "Chauhan Tent House",
    category: "Dining Setup",
    image: "/images/tent-round-table.jpg",
  },
  {
    id: "g-26",
    title: "Dettol First Aid & Hygiene",
    division: "Chauhan Pharma",
    category: "First Aid",
    image: "/images/prod-dettol-antiseptic.jpg",
  },
  {
    id: "g-12",
    title: "Event Seating & Banquet Chairs",
    division: "Chauhan Tent House",
    category: "Seating",
    image: "/images/tent-chairs.jpg",
  },
  {
    id: "g-27",
    title: "Multivitamins & Vitamin C Immunity",
    division: "Chauhan Pharma",
    category: "Vitamins",
    image: "/images/prod-multivitamins-30.jpg",
  },
  {
    id: "g-13",
    title: "Guest Bedding & Foam Mattresses",
    division: "Chauhan Tent House",
    category: "Bedding",
    image: "/images/tent-mattress.png",
  },
  {
    id: "g-6",
    title: "Healthcare & Wellness Essentials",
    division: "Chauhan Pharma",
    category: "Wellness Care",
    image: "/images/store-banner.jpg",
  },
  {
    id: "g-14",
    title: "Heavy-Duty Catering Lagan & Utensils",
    division: "Chauhan Tent House",
    category: "Catering Equipment",
    image: "/images/tent-catering-lagan.png",
  },
  {
    id: "g-7",
    title: "Home Diagnostic & Health Devices",
    division: "Chauhan Pharma",
    category: "Health Devices",
    image: "/images/cat-devices.jpg",
  },
  {
    id: "g-15",
    title: "Red & Gold Wedding Tent Corridor",
    division: "Chauhan Tent House",
    category: "Wedding Tent",
    image: "/images/tent-corridor-lights.jpg",
  },
  {
    id: "g-8",
    title: "Ayurvedic & Herbal Formulations",
    division: "Chauhan Pharma",
    category: "Ayurvedic Care",
    image: "/images/cat-ayurvedic.jpg",
  },
  {
    id: "g-16",
    title: "Evening Pandal & Floral Draping",
    division: "Chauhan Tent House",
    category: "Pandal Setup",
    image: "/images/tent-evening-pandal.jpg",
  },
  {
    id: "g-17",
    title: "Decorated Entry Passage & Panels",
    division: "Chauhan Tent House",
    category: "Entry Decor",
    image: "/images/tent-entry-passage.jpg",
  },
  {
    id: "g-18",
    title: "Pleated Tent Ceiling Draping",
    division: "Chauhan Tent House",
    category: "Ceiling Decor",
    image: "/images/tent-ceiling-draping.jpg",
  },
  {
    id: "g-19",
    title: "Outdoor Canopy & Gazebo Setup",
    division: "Chauhan Tent House",
    category: "Canopy Tent",
    image: "/images/tent-canopy-gazebo.jpg",
  },
];
