export type ProjectSeed = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  number: string;
  year: string;
  deployment: string;
  liveUrl: string;
  githubUrl?: string;
  thumbnail: string;
  description: string;
  overview: string;
  purpose: string;
  problem: string;
  features: string[];
  technologies: string[];
  featured: boolean;
  order: number;
};

/**
 * Every entry below was verified by opening the live URL.
 * GitHub links are listed only where the repository is public.
 */
export const projectSeeds: ProjectSeed[] = [
  {
    slug: "smit-bootcamp",
    title: "SMIT BOOTCAMP",
    subtitle: "An enterprise bootcamp management platform with role portals and QR attendance.",
    category: "Full-Stack",
    number: "01",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://smit-bootcamp.vercel.app",
    githubUrl: "https://github.com/muhammadibsam63/smit-bootcamp",
    thumbnail: "/images/projects/smit-bootcamp.webp",
    description:
      "A complete bootcamp platform — admissions, role-based HR, Mentor, Staff and Student portals, QR attendance, assignments and verifiable certificates.",
    overview:
      "SMIT BOOTCAMP brings the whole learning journey into one platform: discover a program, apply online, attend daily classes, submit assignments, build projects and earn verifiable certificates. HR creates attendance sessions and displays a dynamic QR code that Students, Mentors and Staff scan to check in and out.",
    purpose:
      "Built as a production system for running a real bootcamp cohort — admissions, daily attendance, coursework and certification in one place instead of scattered spreadsheets and chat threads.",
    problem:
      "Bootcamp operations span four roles with different permissions. The platform needed one login that resolves each role into its own dashboard, plus attendance that is fast and hard to fake.",
    features: [
      "Role-based portals for HR, Mentor, Staff and Student",
      "Dynamic QR attendance with automatic check-in and check-out",
      "Online admissions and application flow",
      "Assignments with mentor feedback",
      "Verifiable certificates with unique ID checks",
      "Installable PWA with an Android app",
      "AI assistant for platform questions",
    ],
    technologies: ["Next.js", "React", "MongoDB", "Authentication", "PWA", "Vercel"],
    featured: true,
    order: 1,
  },
  {
    slug: "foodbridge",
    title: "FOODBRIDGE",
    subtitle: "An AI-assisted food donation platform connecting donors with verified welfare organisations in Karachi.",
    category: "Full-Stack",
    number: "02",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://foodbridge-ten-eta.vercel.app",
    githubUrl: "https://github.com/muhammadibsam63/Foodbridge",
    thumbnail: "/images/projects/foodbridge.webp",
    description:
      "Rescue Food. Reduce Waste. Feed Hope. — surplus food from donors reaches verified welfare organisations across Karachi with a complete record of every pickup.",
    overview:
      "FoodBridge connects surplus food from donors with verified welfare organisations across Karachi — safely, quickly, and with a complete record of every pickup. Donor, Welfare, Volunteer and Admin portals run the donation lifecycle, one-time pickup codes confirm handovers, and exact addresses stay private until a pickup is confirmed.",
    purpose:
      "Built to reduce food waste in Karachi by giving donors a trustworthy route to verified organisations instead of informal, untracked handovers.",
    problem:
      "Food donation fails on trust and coordination: donors do not know who is genuine, and pickups are hard to verify. The platform needed verified organisations, private addresses and a provable pickup record.",
    features: [
      "Donor, Welfare, Volunteer and Admin portals",
      "Verified welfare organisations only",
      "One-time pickup codes for confirmed handovers",
      "Exact addresses kept private until pickup",
      "AI assistant for donors and organisations",
      "Installable PWA with an Android app",
      "Public impact and transparency pages",
    ],
    technologies: ["Next.js", "React", "MongoDB", "AI Assistant", "PWA", "Vercel"],
    featured: true,
    order: 2,
  },
  {
    slug: "apex-velocity",
    title: "APEX VELOCITY",
    subtitle: "An original open-world 3D racing game playable in the browser.",
    category: "3D / Interactive",
    number: "03",
    year: "2026",
    deployment: "Cloudflare Pages",
    liveUrl: "https://enraged-riders.pages.dev",
    githubUrl: "https://github.com/muhammadibsam63/Enraged_Riders_Car_game",
    thumbnail: "/images/projects/apex-velocity-enraged-riders.webp",
    description:
      "A genuinely playable browser racing game — 10 cars, 10 race modes, changing weather and time of day, touch and gamepad controls, installable as a PWA. The deployed build opens under its ENRAGED RIDERS title screen.",
    overview:
      "APEX VELOCITY is an original open-world 3D racing game built for PC, mobile and tablet. It ships with a garage of 10 cars, 10 race modes, multiple environments, weather and time-of-day changes, AI traffic and racers, working graphics settings and synthesised audio — a real game loop, not a mockup.",
    purpose:
      "Built to prove a full game — vehicle physics, environments, AI and controls — can run entirely in the browser as an installable PWA.",
    problem:
      "Browser games usually trade away either visuals or performance. The build needed sculpted cars, textured roads and bloom while staying playable on phones as well as desktops.",
    features: [
      "10 cars with a garage and 10 race modes",
      "Open-world environments with weather and time-of-day changes",
      "AI traffic and rival racers",
      "Keyboard, gamepad and touch controls, including a cockpit camera",
      "Working graphics quality presets",
      "Installable PWA with synthesised engine audio",
    ],
    technologies: ["Next.js", "Three.js", "WebGL", "Game Physics", "PWA"],
    featured: true,
    order: 3,
  },
  {
    slug: "contextos",
    title: "ContextOS",
    subtitle: "A permission-controlled personal context and records platform.",
    category: "Full-Stack",
    number: "04",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://contextos-six.vercel.app",
    githubUrl: "https://github.com/muhammadibsam63/contextos",
    thumbnail: "/images/projects/contextos.webp",
    description:
      "One permission-controlled layer for the context your applications are allowed to see — owned by you, auditable by design. Intelligence runs in an honestly labelled basic mode that answers from your own records.",
    overview:
      "ContextOS connects your knowledge, applications and tools through one intelligent, secure, permission-based context infrastructure — and lets you decide exactly what each one may see. Access is deny-by-default with hashed credentials and an append-only audit trail. The Intelligence layer is honestly labelled basic mode: it answers from your records rather than claiming live AI responses.",
    purpose:
      "Built around a simple idea: your context should belong to you, and every application that reads it should do so with explicit, revocable permission.",
    problem:
      "Applications collect context about users without giving users control or visibility. ContextOS needed permission scopes, credential hashing and an audit log that makes every access inspectable.",
    features: [
      "Permission-controlled context with deny-by-default access",
      "Knowledge graph and context exchange views",
      "Hashed credentials and an append-only audit trail",
      "Intelligence in basic mode — answers from your own records",
      "Developer platform with API health reporting",
      "Pricing, security and integrations sections",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Authentication", "Vercel"],
    featured: false,
    order: 4,
  },
  {
    slug: "freelancehub-x",
    title: "FreelanceHub X",
    subtitle: "A merit-based freelancing ecosystem built on verified skills.",
    category: "Full-Stack",
    number: "05",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://freelancerhub-x.vercel.app",
    thumbnail: "/images/projects/freelancehub-x.webp",
    description:
      "Talent Without Boundaries — a cinematic, merit-based freelancing ecosystem where verified skills, practical assessments and structured contracts connect proven talent with meaningful work.",
    overview:
      "FreelanceHub X is one professional ecosystem to prove your skills, showcase your work, connect with clients and build your future. Talent carries a Skill Passport backed by assessment evidence, clients explore projects and discover verified talent, and structured contracts keep engagements clear.",
    purpose:
      "Designed so freelancers are judged on demonstrated skill — assessments and evidence — rather than unverifiable profile claims.",
    problem:
      "Freelance marketplaces struggle with trust on both sides. The platform needed skill verification, assessment attempts and a passport-style evidence record to make quality visible before hiring.",
    features: [
      "Skill Passport with verified evidence per freelancer",
      "Assessment centre for JavaScript, React and product design",
      "Explore projects across web, UI/UX, mobile and Web3",
      "Discover verified talent with top skill scores",
      "Structured contracts and trust & safety resources",
      "Command-K search across talent and projects",
    ],
    technologies: ["Next.js", "React", "Responsive Design", "Vercel"],
    featured: false,
    order: 5,
  },
  {
    slug: "trimora-traders",
    title: "Trimora Traders",
    subtitle: "A digital luxury house curating ceramics, textiles and lighting.",
    category: "E-Commerce",
    number: "06",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://trimora-traders.vercel.app",
    thumbnail: "/images/projects/trimora-traders.webp",
    description:
      "Objects that hold a room — a quiet collection of ceramics, textiles and lighting chosen for craft, longevity and quiet confidence.",
    overview:
      "TRIMORA TRADERS is a digital luxury house from Pakistan curating considered living: ceramics, linen, light and objects chosen for the way they wear over time. The storefront pairs editorial typography with collections, best sellers, a wishlist and bag, and concierge contact over WhatsApp.",
    purpose:
      "Built as a premium commerce experience where restraint and photography carry the brand, and every object is presented like a piece in a gallery.",
    problem:
      "Luxury homeware loses its value in a discount-store interface. The design needed calm spacing, serif-led type and collection storytelling while keeping shopping actions one tap away.",
    features: [
      "Editorial hero with curated piece spotlight",
      "Collections, new arrivals and best sellers",
      "Shop with wishlist and bag actions",
      "Complimentary delivery messaging over Rs. 10,000",
      "Concierge contact by email, phone and WhatsApp",
      "Studio and about storytelling sections",
    ],
    technologies: ["E-Commerce UI", "Responsive Design", "Vercel"],
    featured: false,
    order: 6,
  },
  {
    slug: "hcm-lite",
    title: "HCM Lite",
    subtitle: "A human capital management app with a logged-in entry point.",
    category: "Full-Stack",
    number: "07",
    year: "2026",
    deployment: "Netlify",
    liveUrl: "https://calm-lebkuchen-7e99c8.netlify.app/login",
    thumbnail: "/images/projects/hcm-lite.webp",
    description:
      "A human capital management web app whose public entry point is an authentication screen with demo admin, employee and HR accounts.",
    overview:
      "HCM Lite is a web application deployed on Netlify whose public entry point is a login screen. The sign-in card includes demo accounts for Admin, Employee and HR roles, which suggests a role-aware workspace behind authentication.",
    purpose:
      "Built to practise authentication-gated application flows for a human-capital-management style product, and to explore how different roles enter the same system.",
    problem:
      "The interface needed a single, clear entry point that could route three different workplace roles into one product without exposing the workspace to unauthenticated visitors.",
    features: [
      "Dedicated /login route as the public entry point",
      "Email and password authentication form",
      "Demo accounts for Admin, Employee and HR roles",
      "Role selection that autofills demo credentials",
      "Sign-in view rendered inside a branded workspace frame",
    ],
    technologies: ["React", "Authentication", "Netlify"],
    featured: false,
    order: 7,
  },
  {
    slug: "skillforge-pro",
    title: "SkillForge Pro",
    subtitle: "A course platform landing experience with a catalogue and learner proof.",
    category: "Frontend",
    number: "08",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://skillforgepro-web.vercel.app/",
    thumbnail: "/images/projects/skillforge-pro.png",
    description:
      "A project-based learning platform marketing site with a course catalogue, instructor profiles, testimonials and an FAQ.",
    overview:
      "SkillForge Pro presents a course platform: a hero with enrolment messaging, a popular-course catalogue with pricing and ratings, instructor profiles, learner testimonials, an FAQ accordion, a newsletter block and a full footer. A light/dark theme toggle is available in the header.",
    purpose:
      "Designed as the public front door for an education product, where the catalogue and social proof have to carry the decision to enrol.",
    problem:
      "Course platforms compete on trust. The page needed to surface outcomes, instructors and pricing quickly without burying the catalogue under marketing copy.",
    features: [
      "Hero with enrolment badge and dual calls to action",
      "Course cards with category, level, rating, duration and discounted price",
      "Favourite toggle on each course",
      "Instructor section with student counts and course totals",
      "Learner testimonial cards",
      "FAQ accordion with expandable answers",
      "Newsletter form and light/dark theme toggle",
    ],
    technologies: ["React", "Responsive Design", "Vercel"],
    featured: false,
    order: 8,
  },
  {
    slug: "aerotrip",
    title: "AeroTrip",
    subtitle: "A flight booking interface built around a real search flow.",
    category: "Frontend",
    number: "09",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://aero-trip-jet.vercel.app/",
    thumbnail: "/images/projects/aerotrip.png",
    description:
      "A travel booking experience with a multi-mode flight search, destination discovery, featured fares and package deals.",
    overview:
      "AeroTrip is a travel product interface: a cinematic hero leads into a flight search panel with round-trip, one-way and multi-city modes, origin and destination selection, dates and traveller counts. Below it sit destination cards, featured flights with fare badges, airline partners, offers, flight-and-stay packages and traveller reviews.",
    purpose:
      "Built to practise a dense, stateful booking interface where several inputs must stay coherent while the visual design stays calm.",
    problem:
      "Flight search forms are naturally cluttered. The challenge was keeping route, date and traveller inputs legible inside a premium travel layout without losing the search behaviour.",
    features: [
      "Round trip, one-way and multi-city search modes",
      "From / To airport selectors with a swap action",
      "Depart, return and traveller controls",
      "Destination discovery cards with weather and starting fares",
      "Featured flight cards with fare badges and amenity icons",
      "Saved-flight action per result",
      "Currency selector and light/dark theme toggle",
      "Flight-and-stay package cards and traveller review carousel",
    ],
    technologies: ["React", "Responsive Design", "Vercel"],
    featured: false,
    order: 9,
  },
  {
    slug: "3d-react-game",
    title: "3D React Game",
    subtitle: "A browser game rendered in three dimensions from a React app.",
    category: "3D / Interactive",
    number: "10",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://react-3-d-game-cdq4.vercel.app/",
    thumbnail: "/images/projects/3d-react-game.webp",
    description:
      "A daylight zombie survival game with a 3D scene, mode selection and an in-browser play loop.",
    overview:
      "The project opens on a game title screen with a mode-selection prompt and a play action, then hands the visitor into a browser-playable 3D survival game. The scene is rendered live rather than as a video or image sequence.",
    purpose:
      "An exploration of interactive 3D inside React — camera, scene and game state driven from a component tree rather than a static page.",
    problem:
      "Browser games need immediate responsiveness. The entry screen had to load quickly and make the jump into the playable scene obvious.",
    features: [
      "Daylight zombie survival theme",
      "Title screen with mode selection prompt",
      "Play action that enters the game",
      "Live 3D scene rendered in the browser",
    ],
    technologies: ["React", "Three.js", "Game Logic", "Vercel"],
    featured: false,
    order: 10,
  },
  {
    slug: "luxury-stay",
    title: "Luxury Stay Hostel",
    subtitle: "A boutique stay booking experience with a search-first hero.",
    category: "Frontend",
    number: "11",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://pro-luxuary-stay-hostel-fj51.vercel.app/",
    thumbnail: "/images/projects/luxury-stay.webp",
    description:
      "A hand-picked hotel and villa booking site with destination, date and guest search, plus offers and gallery browsing.",
    overview:
      "Luxury Stay presents independent hotels, villas and riads. The hero combines editorial typography with a booking bar for destination, check-in, check-out and guests, and the navigation covers hotels, destinations, offers, gallery and about.",
    purpose:
      "Built as a premium hospitality front end where a single search bar has to feel as considered as the photography around it.",
    problem:
      "A hotel hero must sell atmosphere and convert at the same time. The design needed the search controls visible immediately without breaking the editorial composition.",
    features: [
      "Destination, check-in, check-out and guest search bar",
      "Curated-property hero messaging",
      "Hotels, destinations, offers and gallery navigation",
      "Saved-property action and sign-in entry",
      "Editorial full-bleed imagery",
    ],
    technologies: ["React", "Responsive Design", "Vercel"],
    featured: false,
    order: 11,
  },
  {
    slug: "luxora-watches",
    title: "Luxora Watches",
    subtitle: "A premium watch store with a builder, journal and flash-sale timer.",
    category: "E-Commerce",
    number: "12",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://luxora-watches-phi.vercel.app/",
    thumbnail: "/images/projects/luxora-watches.webp",
    description:
      "A luxury watch storefront with collections, a build-your-watch flow, a journal and a live flash-sale countdown.",
    overview:
      "Luxora is a watch commerce experience: serif-led editorial typography, a flash-sale countdown, collection and product discovery, a build-your-watch configurator entry, journal content and standard account, wishlist and cart actions.",
    purpose:
      "An exercise in luxury e-commerce art direction, where restraint and product photography do more work than interface decoration.",
    problem:
      "Luxury products lose value when the interface feels like a discount marketplace. The store needed urgency (the sale timer) without cheapening the brand.",
    features: [
      "Flash-sale countdown with ending time",
      "Shop menu, collections and journal sections",
      "Build Your Watch configurator entry point",
      "Product spotlight with specification highlights",
      "Wishlist, cart and account navigation",
      "Search entry with keyboard shortcut hint",
    ],
    technologies: ["React", "E-Commerce UI", "Responsive Design", "Vercel"],
    featured: false,
    order: 12,
  },
  {
    slug: "nova-store",
    title: "NovaStore",
    subtitle: "A catalogue-driven storefront powered by a public product API.",
    category: "E-Commerce",
    number: "13",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://ecomerce-web-ebon.vercel.app/",
    thumbnail: "/images/projects/nova-store.png",
    description:
      "An e-commerce catalogue with API-fed products, category filtering, discounts, ratings, wishlist and cart actions.",
    overview:
      "NovaStore lists products fetched from a live product API: a category sidebar spanning beauty, fragrances, furniture, groceries, laptops and more, product cards with discount badges, stock counts, ratings, struck-through original prices, add-to-cart and detail links.",
    purpose:
      "Built to practise consuming a real REST product API and keeping a large catalogue browsable through category navigation and card-level actions.",
    problem:
      "With hundreds of products from one endpoint, the interface had to stay fast and readable while every card still carried price, discount, rating and stock information.",
    features: [
      "Category navigation across 24 product categories",
      "API-fed product grid with images and descriptions",
      "Discount percentages and struck-through original prices",
      "Star ratings and remaining-stock indicators",
      "Add to cart and wishlist actions",
      "Dedicated product detail links",
    ],
    technologies: ["React", "REST APIs", "E-Commerce UI", "Vercel"],
    featured: false,
    order: 13,
  },
  {
    slug: "nexora",
    title: "NEXORA",
    subtitle: "An esports platform landing page with a competitive identity.",
    category: "Frontend",
    number: "14",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://nexora-3nlw.vercel.app/",
    thumbnail: "/images/projects/nexora.png",
    description:
      "A gaming community and esports site with season theming, platform statistics, feature pillars and a game roster.",
    overview:
      "NEXORA is a competitive gaming destination: a season-tagged hero, headline platform metrics, feature pillars covering competitive play, multiplayer, community and esports events, and a trending game grid with ratings and play actions.",
    purpose:
      "A study in gaming-brand art direction — high-contrast type, dark surfaces and stat-led social proof without sacrificing page structure.",
    problem:
      "Gaming sites tend to overload effects. This one needed a strong identity while keeping the information architecture and navigation readable.",
    features: [
      "Season 04 hero with primary and secondary actions",
      "Platform statistics (players, titles, prize pools, uptime)",
      "Four feature pillars for competitive, multiplayer, community and esports",
      "Trending game cards with ratings, genres and play actions",
      "Dashboard and community navigation entries",
      "Discord, Twitch, X and YouTube links",
    ],
    technologies: ["React", "UI Design", "Responsive Design", "Vercel"],
    featured: false,
    order: 14,
  },
  {
    slug: "smit-hackathon",
    title: "MaintainIQ",
    subtitle: "An asset and work-order system built during a SMIT hackathon.",
    category: "Hackathon",
    number: "15",
    year: "2026",
    deployment: "Vercel",
    liveUrl: "https://smit-hackathon-maintain-iq.vercel.app/",
    thumbnail: "/images/projects/maintain-iq.png",
    description:
      "A maintainability dashboard concept with role-based access, technician diagnostics and an authentication entry.",
    overview:
      "MaintainIQ is a smart asset and work-order management concept: hardware deployments, diagnostic pipelines and operational handovers. The public view is a split authentication screen with role-based access messaging, technician diagnostic logs and Google Workspace sign-in, plus a registration path.",
    purpose:
      "Built during a hackathon to explore how maintenance teams could authorise handovers and track assets from one workspace.",
    problem:
      "Maintenance workflows span roles and devices. The product needed an access model clear enough to onboard technicians quickly under hackathon time pressure.",
    features: [
      "Split authentication screen with product summary",
      "Email and password sign-in",
      "Role-based access control messaging",
      "Technician diagnostics logs entry point",
      "Google Workspace sign-in option",
      "Registration path for new accounts",
    ],
    technologies: ["React", "Authentication", "Hackathon", "Vercel"],
    featured: false,
    order: 15,
  },
];

export const projectCategories = [
  "All",
  "Full-Stack",
  "Frontend",
  "3D / Interactive",
  "E-Commerce",
  "Hackathon",
] as const;
