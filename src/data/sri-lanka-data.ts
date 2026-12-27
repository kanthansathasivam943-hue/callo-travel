export type TourCategory =
  | "All"
  | "Cultural"
  | "Hill Country"
  | "Wildlife"
  | "Beaches & Wellness"
  | "Luxury & Honeymoon";

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<TourCategory, "All">;
  duration: string;
  days: number;
  priceFrom: number;
  image: string;
  badge?: string;
  bestSeason: string;
  route: string[];
  summary: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
}

export interface Destination {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  image: string;
  bestMonths: string;
  travelTimeFromColombo: string;
  description: string;
  topAttractions: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  title: string;
  category: string;
  description: string;
  image: string;
  location: string;
}

export interface SeasonRegion {
  region: string;
  highlights: string;
  bestMonths: string;
  months: number[]; // 1-12 optimal months
  summary: string;
}

export interface Testimonial {
  name: string;
  origin: string;
  tour: string;
  quote: string;
  rating: number;
}

export const COMPANY_INFO = {
  brandName: "CalloTravel",
  legalName: "CALLO TRAVEL (PVT) LTD",
  addressLine1: "No 7-3/1 E, Galle Road",
  addressLine2: "Colombo - 06, Sri Lanka",
  fullAddress: "No 7-3/1 E, Galle Road, Colombo - 06, Sri Lanka",
  email: "info@callotravel.lk",
  hours: "Mon – Sat: 8:30 AM – 6:30 PM (IST)",
  supportNote: "24/7 WhatsApp & On-Tour Concierge for Active Travelers",
};

export const TOUR_CATEGORIES: TourCategory[] = [
  "All",
  "Cultural",
  "Hill Country",
  "Wildlife",
  "Beaches & Wellness",
  "Luxury & Honeymoon",
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    slug: "classic-sri-lanka-grand-tour",
    title: "Classic Sri Lanka Grand Tour",
    subtitle: "Ancient fortresses, misty tea estates, wild safaris & southern shores",
    category: "Cultural",
    duration: "10 Days / 9 Nights",
    days: 10,
    priceFrom: 1290,
    image: "/images/hero-sigiriya.jpg",
    badge: "Most Popular",
    bestSeason: "Year-Round (Peak Dec – Apr)",
    route: [
      "Colombo",
      "Sigiriya",
      "Kandy",
      "Nuwara Eliya",
      "Ella",
      "Yala",
      "Galle",
    ],
    summary:
      "The quintessential island-wide journey crafted for first-time visitors. Experience UNESCO ancient kingdoms, ride the iconic highland blue train through emerald tea country, track leopards in Yala, and unwind beside the historic ramparts of Galle Fort.",
    highlights: [
      "Sunrise climb up the 5th-century Sigiriya Lion Rock Fortress",
      "Sacred Temple of the Tooth Relic & cultural dance evening in Kandy",
      "Reserved observation seats on the Nanu Oya to Ella scenic train",
      "Private 4x4 morning game drive in Yala National Park",
      "Guided sunset heritage walk inside UNESCO-listed Galle Dutch Fort",
    ],
    inclusions: [
      "9 nights handpicked 4-star & boutique hotels with daily breakfast",
      "Private air-conditioned vehicle with licensed English-speaking chauffeur-guide",
      "Airport meet-and-greet at Bandaranaike International Airport (CMB)",
      "Scenic hill-country train tickets & Yala private 4x4 safari jeep",
      "24/7 Colombo-based CalloTravel concierge support",
    ],
    exclusions: [
      "International flights & Sri Lanka ETA tourist visa",
      "Lunches, dinners (unless specified), and personal gratuities",
      "Monument entrance fees (available as an all-inclusive add-on)",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Colombo & Coastal Welcome",
        location: "Colombo",
        description:
          "Warm airport welcome by your CalloTravel chauffeur-guide. Settle into your Colombo hotel and enjoy an evening stroll along Galle Face Green overlooking the Indian Ocean.",
      },
      {
        day: 2,
        title: "Journey to the Cultural Triangle",
        location: "Sigiriya",
        description:
          "Drive north-east to Dambulla Cave Temple's gilded shrines before checking into a tranquil nature resort near Sigiriya.",
      },
      {
        day: 3,
        title: "Sigiriya Lion Rock & Village Life",
        location: "Sigiriya & Polonnaruwa",
        description:
          "Ascend Sigiriya Rock Fortress in the cool morning light. In the afternoon, explore Polonnaruwa's ancient ruins or enjoy an elephant-gathering safari at Minneriya.",
      },
      {
        day: 4,
        title: "Spice Gardens & Royal Kandy",
        location: "Kandy",
        description:
          "Travel south into the hills via Matale's fragrant spice gardens. Visit the Temple of the Sacred Tooth Relic at dusk.",
      },
      {
        day: 5,
        title: "Peradeniya Gardens & Ceylon Tea Hills",
        location: "Nuwara Eliya",
        description:
          "Stroll through the Royal Botanical Gardens before winding past waterfalls into Nuwara Eliya's misty tea estates, complete with an estate factory tasting.",
      },
      {
        day: 6,
        title: "The Iconic Blue Train to Ella",
        location: "Ella",
        description:
          "Board one of the world's most scenic rail journeys from Nanu Oya to Ella, weaving past cloud forests and terraced slopes. Visit the Nine Arch Bridge.",
      },
      {
        day: 7,
        title: "Little Adam's Peak & Journey to the Wild",
        location: "Yala",
        description:
          "Hike Little Adam's Peak at sunrise, stop by Ravana Falls, and descend into Sri Lanka's dry-zone wilderness near Yala.",
      },
      {
        day: 8,
        title: "Dawn Leopard Safari & Southern Coast",
        location: "Yala to Galle",
        description:
          "Head out at first light by private 4x4 in search of Sri Lankan leopards, sloth bears, and wild elephants before heading west to the southern coastline.",
      },
      {
        day: 9,
        title: "Galle Fort & Indian Ocean Leisure",
        location: "Galle / Mirissa",
        description:
          "Wander cobblestone lanes, boutique cafés, and rampart views inside Galle Fort, with unhurried afternoon time on golden beaches.",
      },
      {
        day: 10,
        title: "Southern Expressway to Colombo & Departure",
        location: "Colombo (CMB)",
        description:
          "Relaxed coastal breakfast followed by a smooth transfer via the Southern Expressway to Bandaranaike International Airport.",
      },
    ],
  },
  {
    slug: "emerald-highlands-tea-trail",
    title: "Emerald Highlands & Blue Train Escape",
    subtitle: "Cloud-kissed tea trails, colonial bungalows & iconic highland rail",
    category: "Hill Country",
    duration: "6 Days / 5 Nights",
    days: 6,
    priceFrom: 790,
    image: "/images/ella-train.jpg",
    badge: "Scenic Favorite",
    bestSeason: "Jan – Apr & Jul – Sep",
    route: ["Colombo", "Kandy", "Hatton", "Nuwara Eliya", "Ella"],
    summary:
      "Escape into Sri Lanka's cool central highlands. Sip single-origin Ceylon tea straight from historic plantations, hike panoramic ridge trails, and ride the famous blue train across Ella's Nine Arch Bridge.",
    highlights: [
      "Private guided tea-plucking and tasting experience in Nuwara Eliya",
      "Reserved scenic train passage across mountain viaducts to Ella",
      "Sunrise hikes to Little Adam's Peak & Ella Rock",
      "Waterfall-lined scenic drives past Ramboda & St. Clair's Falls",
    ],
    inclusions: [
      "5 nights charming hillside boutique hotels & heritage tea bungalows",
      "Private chauffeur-driven touring vehicle throughout",
      "Highland train tickets & guided tea factory tour",
      "Daily breakfast & airport transfers",
    ],
    exclusions: [
      "International airfare & visa fees",
      "Personal expenses, lunches & optional adventure activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Colombo to Royal Kandy",
        location: "Kandy",
        description:
          "Scenic drive into the foothills, lakeside evening walk, and visit to the Temple of the Sacred Tooth Relic.",
      },
      {
        day: 2,
        title: "Waterfalls & Tea Country",
        location: "Nuwara Eliya",
        description:
          "Climb through terraced tea valleys, pause at Ramboda Falls, and enjoy afternoon high tea at a colonial estate.",
      },
      {
        day: 3,
        title: "Horton Plains & World's End",
        location: "Nuwara Eliya",
        description:
          "Early morning guided cloud-forest walk to World's End cliff drop and Baker's Falls, followed by a relaxed lakeside evening.",
      },
      {
        day: 4,
        title: "Scenic Highland Rail to Ella",
        location: "Ella",
        description:
          "Take the iconic train ride from Nanu Oya to Ella. Capture sunset views over the Nine Arch Bridge.",
      },
      {
        day: 5,
        title: "Ella Ridges & Ceylon Culinary Evening",
        location: "Ella",
        description:
          "Morning hike up Little Adam's Peak and a hands-on Sri Lankan rice-and-curry cooking session with a local family.",
      },
      {
        day: 6,
        title: "Return to Colombo",
        location: "Colombo",
        description:
          "Leisurely morning coffee overlooking Ella Gap before returning to Colombo or the airport.",
      },
    ],
  },
  {
    slug: "wild-ceylon-safari-expedition",
    title: "Wild Ceylon Leopard & Elephant Safari",
    subtitle: "Four premier wildlife habitats from savanna leopards to blue whales",
    category: "Wildlife",
    duration: "7 Days / 6 Nights",
    days: 7,
    priceFrom: 1080,
    image: "/images/yala-safari.jpg",
    badge: "Wildlife Specialist",
    bestSeason: "Dec – Apr & Jul – Oct",
    route: ["Colombo", "Minneriya", "Udawalawe", "Yala", "Mirissa"],
    summary:
      "Designed for nature lovers and photographers. Track elusive Sri Lankan leopards in Yala, witness vast elephant herds in Udawalawe and Minneriya, and venture into the Indian Ocean off Mirissa to spot blue whales.",
    highlights: [
      "Two dedicated private 4x4 safari drives in Yala National Park",
      "Close-range wild elephant encounters in Udawalawe National Park",
      "Naturalist-led birding & lakeside wildlife tracking",
      "Ethical morning whale & dolphin watching cruise from Mirissa (seasonal)",
    ],
    inclusions: [
      "6 nights eco-lodges, safari camps & coastal stays with breakfast",
      "4 private 4x4 safari jeep excursions with experienced trackers",
      "Private vehicle & naturalist-trained chauffeur-guide",
      "Airport transfers & 24/7 support from our Colombo 06 desk",
    ],
    exclusions: [
      "International flights & visa",
      "National park entry permits (quoted transparently at booking)",
    ],
    itinerary: [
      {
        day: 1,
        title: "Colombo to Cultural Heartland",
        location: "Habarana",
        description:
          "Transfer to lush forest lodges in Habarana, gateway to Sri Lanka's northern wildlife parks.",
      },
      {
        day: 2,
        title: "Minneriya / Kaudulla Elephant Gathering",
        location: "Minneriya",
        description:
          "Afternoon jeep safari beside ancient reservoirs to watch herds of Asian elephants graze and bathe.",
      },
      {
        day: 3,
        title: "Journey South to Udawalawe",
        location: "Udawalawe",
        description:
          "Scenic drive south via the foothills. Visit the Elephant Transit Home during feeding time.",
      },
      {
        day: 4,
        title: "Udawalawe Safari & Transfer to Yala",
        location: "Yala",
        description:
          "Dawn safari across Udawalawe's grasslands before transferring to your luxury safari camp bordering Yala.",
      },
      {
        day: 5,
        title: "Full-Day Yala Leopard Tracking",
        location: "Yala National Park",
        description:
          "Morning and late-afternoon game drives targeting leopards, sloth bears, spotted deer, crocodiles, and vibrant birdlife.",
      },
      {
        day: 6,
        title: "Mirissa Marine Safari & Sunset Coast",
        location: "Mirissa",
        description:
          "Head to the southern shore for coastal relaxation and a sunrise whale-watching voyage the following morning.",
      },
      {
        day: 7,
        title: "Whale Watching & Departure Transfer",
        location: "Mirissa to Colombo",
        description:
          "Morning marine excursion off Mirissa before an expressway drive back to Colombo.",
      },
    ],
  },
  {
    slug: "southern-coast-luxury-honeymoon",
    title: "Southern Coast & Boutique Honeymoon",
    subtitle: "Private tea bungalows, luxury tented safaris & candlelit ocean villas",
    category: "Luxury & Honeymoon",
    duration: "8 Days / 7 Nights",
    days: 8,
    priceFrom: 1540,
    image: "/images/galle-coast.jpg",
    badge: "Couples Choice",
    bestSeason: "Nov – Apr",
    route: ["Colombo", "Hatton Tea Trails", "Yala", "Galle Fort", "Mirissa"],
    summary:
      "An intimate, slow-paced luxury retreat crafted for couples and honeymooners. Combine colonial planter bungalows, private bush dinners under starlit skies in Yala, and oceanfront boutique villas along the golden south coast.",
    highlights: [
      "Private candlelit dinner overlooking emerald tea valleys",
      "Luxury glamping lodge experience near Yala with private jeep safari",
      "Boutique heritage stay inside 17th-century Galle Fort",
      "Couples Ayurveda spa ritual & sunset catamaran cruise",
    ],
    inclusions: [
      "7 nights 5-star boutique hotels, tea bungalows & beachfront villas",
      "Honeymoon amenities, room upgrades where available & private dining touchpoints",
      "Chauffeur-driven executive SUV throughout the island",
      "Private airport VIP arrival welcome & dedicated concierge",
    ],
    exclusions: [
      "International flights & visa",
      "Personal spa add-ons & fine wines",
    ],
    itinerary: [
      {
        day: 1,
        title: "VIP Arrival & Galle Face Sunset",
        location: "Colombo",
        description:
          "Private transfer to a heritage Colombo hotel with welcome refreshments and sunset ocean views.",
      },
      {
        day: 2,
        title: "Hatton Tea Country Retreat",
        location: "Hatton / Castlereagh",
        description:
          "Ascend into serene tea valleys surrounding Castlereagh Reservoir for private bungalow hospitality.",
      },
      {
        day: 3,
        title: "Tea Trails & Private Planter's High Tea",
        location: "Hatton",
        description:
          "Unhurried morning nature walk, private tea tasting, and a candlelit dinner beside the garden.",
      },
      {
        day: 4,
        title: "Luxury Safari Camp in Yala",
        location: "Yala",
        description:
          "Drive south to an exclusive tented sanctuary near Yala with a sunset bush-cocktails welcome.",
      },
      {
        day: 5,
        title: "Private Morning Safari & Galle Fort",
        location: "Galle Fort",
        description:
          "Track wildlife at sunrise before arriving at your restored colonial townhouse hotel inside Galle Fort.",
      },
      {
        day: 6,
        title: "Galle Ramparts & Southern Bays",
        location: "Galle / Mirissa",
        description:
          "Explore artisan boutiques and art galleries before checking into a beachfront villa in Mirissa.",
      },
      {
        day: 7,
        title: "Beach Bliss & Couples Ayurveda Spa",
        location: "Mirissa",
        description:
          "Full day of barefoot tropical leisure, rejuvenating spa ritual, and a romantic farewell seafood dinner.",
      },
      {
        day: 8,
        title: "Seamless Departure Transfer",
        location: "Colombo (CMB)",
        description:
          "Private highway transfer straight to the airport for your onward flight.",
      },
    ],
  },
  {
    slug: "ancient-kingdoms-heritage-journey",
    title: "Ancient Kingdoms & Cultural Triangle",
    subtitle: "2,500 years of royal citadels, rock temples & sacred cities",
    category: "Cultural",
    duration: "5 Days / 4 Nights",
    days: 5,
    priceFrom: 650,
    image: "/images/kandy-temple.jpg",
    bestSeason: "Year-Round",
    route: ["Colombo", "Anuradhapura", "Sigiriya", "Polonnaruwa", "Kandy"],
    summary:
      "Walk through more than two millennia of island civilization. Explore towering dagobas in Anuradhapura, fresco-lined galleries atop Sigiriya, medieval palaces of Polonnaruwa, and Kandy's living royal traditions.",
    highlights: [
      "Guided cycling or chauffeur tour through UNESCO Polonnaruwa",
      "Sacred Bodhi Tree & ancient stupas of Anuradhapura",
      "Sigiriya Lion Rock & Dambulla Golden Cave Temple",
      "Evening ceremony at the Temple of the Sacred Tooth Relic",
    ],
    inclusions: [
      "4 nights heritage & nature resorts with breakfast",
      "Private air-conditioned car & knowledgeable chauffeur-guide",
      "Traditional village catamaran & home-cooked lunch experience",
      "Airport pick-up & drop-off",
    ],
    exclusions: [
      "International flights & visa",
      "Cultural Triangle archaeological pass",
    ],
    itinerary: [
      {
        day: 1,
        title: "Colombo to Sacred Anuradhapura",
        location: "Anuradhapura",
        description:
          "Journey to Sri Lanka's first ancient capital to witness colossal brick stupas and the Jaya Sri Maha Bodhi.",
      },
      {
        day: 2,
        title: "Sigiriya Fortress & Village Lunch",
        location: "Sigiriya",
        description:
          "Climb Sigiriya Rock Fortress and share an authentic clay-pot Sri Lankan lunch in a tranquil village.",
      },
      {
        day: 3,
        title: "Medieval Ruins of Polonnaruwa",
        location: "Polonnaruwa",
        description:
          "Discover Gal Vihara's carved granite Buddhas and royal lotus baths amidst shaded parkland.",
      },
      {
        day: 4,
        title: "Dambulla Caves to Royal Kandy",
        location: "Kandy",
        description:
          "Visit Dambulla's painted rock caves en route to Kandy for an evening Kandyan dance performance and temple blessing.",
      },
      {
        day: 5,
        title: "Kandy Markets & Return to Colombo",
        location: "Colombo",
        description:
          "Browse Kandy's vibrant produce market and artisan crafts before returning to Colombo.",
      },
    ],
  },
  {
    slug: "southern-shores-wellness-retreat",
    title: "Southern Shores, Whales & Ayurveda",
    subtitle: "Sun-drenched beaches, gentle surf bays & holistic island healing",
    category: "Beaches & Wellness",
    duration: "6 Days / 5 Nights",
    days: 6,
    priceFrom: 890,
    image: "/images/mirissa-beach.jpg",
    bestSeason: "Nov – Apr",
    route: ["Colombo", "Bentota", "Galle Fort", "Weligama", "Mirissa"],
    summary:
      "Recharge along Sri Lanka's palm-lined southern coastline. Blend authentic Ayurveda wellness therapies, river safaris in Bentota, beginner-friendly surf in Weligama, and golden sunsets at Coconut Tree Hill.",
    highlights: [
      "Authentic physician-guided Ayurveda spa & herbal wellness session",
      "Madu River mangrove boat safari & cinnamon island visit",
      "Sunset strolls at Mirissa's Coconut Tree Hill & Galle Fort",
      "Optional morning surf lesson in Weligama or snorkeling with sea turtles",
    ],
    inclusions: [
      "5 nights handpicked beachfront resorts with breakfast",
      "Private coastal chauffeur transfers & guided Galle Fort tour",
      "Madu River boat excursion & welcome Ayurveda spa treatment",
      "Airport transfers & round-the-clock support",
    ],
    exclusions: [
      "International airfare & visa",
      "Optional surf coaching & scuba diving",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Bentota Golden Sands",
        location: "Bentota",
        description:
          "Smooth coastal highway drive to your tranquil beachfront sanctuary in Bentota.",
      },
      {
        day: 2,
        title: "Madu River Mangroves & Ayurveda",
        location: "Bentota",
        description:
          "Glide through emerald mangrove tunnels, visit a cinnamon island, and enjoy a restorative Ayurveda massage.",
      },
      {
        day: 3,
        title: "Galle Dutch Fort & Southern Bays",
        location: "Galle to Mirissa",
        description:
          "Spend the morning exploring Galle's historic lighthouse and boutiques before continuing to Mirissa.",
      },
      {
        day: 4,
        title: "Whale Watching & Coconut Tree Hill",
        location: "Mirissa",
        description:
          "Optional sunrise marine safari followed by relaxed beach time and iconic golden-hour views.",
      },
      {
        day: 5,
        title: "Weligama Surf Bay & Turtle Snorkeling",
        location: "Weligama / Mirissa",
        description:
          "Try gentle warm-water surfing or snorkel with green sea turtles along reef-sheltered coves.",
      },
      {
        day: 6,
        title: "Expressway Transfer to Colombo",
        location: "Colombo",
        description:
          "Morning swim and breakfast before returning smoothly to Colombo or the airport.",
      },
    ],
  },
];

export const DESTINATIONS: Destination[] = [
  {
    slug: "sigiriya",
    name: "Sigiriya & Cultural Triangle",
    region: "North Central Province",
    tagline: "Sky-palace rock fortress & ancient kingdoms",
    image: "/images/hero-sigiriya.jpg",
    bestMonths: "Jan – Apr & Jul – Sep",
    travelTimeFromColombo: "~4 hrs drive",
    description:
      "Rising 200 metres above emerald jungle canopy, Sigiriya Lion Rock anchors Sri Lanka's UNESCO Cultural Triangle alongside Dambulla's cave temples, Polonnaruwa, and Anuradhapura.",
    topAttractions: [
      "Sigiriya Lion Rock Fortress",
      "Pidurangala Sunrise Viewpoint",
      "Dambulla Cave Temple",
      "Minneriya Elephant Gathering",
    ],
    featured: true,
  },
  {
    slug: "ella",
    name: "Ella & Central Highlands",
    region: "Uva Province",
    tagline: "Iconic blue trains, cloud forests & dramatic peaks",
    image: "/images/ella-train.jpg",
    bestMonths: "Jan – May & Jul – Sep",
    travelTimeFromColombo: "~5.5 hrs drive / scenic train",
    description:
      "A laid-back mountain village famed for the Nine Arch Bridge, panoramic ridge hikes, cascading waterfalls, and the unforgettable train journey from Kandy and Nanu Oya.",
    topAttractions: [
      "Nine Arch Bridge",
      "Little Adam's Peak",
      "Ella Rock Hike",
      "Ravana Waterfall",
    ],
    featured: true,
  },
  {
    slug: "yala",
    name: "Yala National Park",
    region: "Southern & Uva Border",
    tagline: "World's highest concentration of wild leopards",
    image: "/images/yala-safari.jpg",
    bestMonths: "Feb – Jul",
    travelTimeFromColombo: "~4.5 hrs via expressway",
    description:
      "Where coastal lagoons meet dry-zone jungle scrub, Yala offers exhilarating 4x4 safaris with Sri Lankan leopards, elephants, sloth bears, and over 200 bird species.",
    topAttractions: [
      "Yala Block 1 Leopard Safaris",
      "Patanangala Coastal Dunes",
      "Sithulpawwa Rock Monastery",
      "Luxury Tented Safari Camps",
    ],
    featured: true,
  },
  {
    slug: "galle",
    name: "Galle Fort & South Coast",
    region: "Southern Province",
    tagline: "17th-century UNESCO fort & boutique coastal living",
    image: "/images/galle-coast.jpg",
    bestMonths: "Nov – Apr",
    travelTimeFromColombo: "~2 hrs via expressway",
    description:
      "Wander sunlit Dutch-colonial streets framed by ocean-facing stone ramparts, artisan cafés, boutique villas, and quick access to Unawatuna and Thalpe's golden coves.",
    topAttractions: [
      "Galle Lighthouse & Ramparts",
      "Dutch Reformed Church",
      "Pedlar Street Boutiques",
      "Sunset Walk at Flag Rock",
    ],
    featured: true,
  },
  {
    slug: "kandy",
    name: "Kandy",
    region: "Central Province",
    tagline: "Sacred royal capital nestled beside misty hills",
    image: "/images/kandy-temple.jpg",
    bestMonths: "Dec – Apr & Jul – Aug",
    travelTimeFromColombo: "~3 hrs drive / train",
    description:
      "Sri Lanka's last royal capital blends deep Buddhist heritage, lush botanical gardens, and serene lakefront charm as the cultural gateway to the hill country.",
    topAttractions: [
      "Temple of the Sacred Tooth Relic",
      "Royal Botanical Gardens, Peradeniya",
      "Kandy Lake Promenade",
      "Esala Perahera Festival (Jul/Aug)",
    ],
    featured: true,
  },
  {
    slug: "mirissa",
    name: "Mirissa & Southern Beaches",
    region: "Southern Coast",
    tagline: "Turquoise surf bays, coconut hills & blue whales",
    image: "/images/mirissa-beach.jpg",
    bestMonths: "Nov – Apr",
    travelTimeFromColombo: "~2.5 hrs via expressway",
    description:
      "Sun-warmed turquoise water, iconic palm headlands, vibrant beach cafés, and one of the best destinations in Asia for spotting migrating blue whales.",
    topAttractions: [
      "Coconut Tree Hill",
      "Blue Whale & Dolphin Cruises",
      "Secret Beach Cove",
      "Weligama Surf Bay",
    ],
    featured: true,
  },
  {
    slug: "nuwara-eliya",
    name: "Nuwara Eliya Tea Country",
    region: "Central Highlands",
    tagline: "Emerald Ceylon tea estates & cool mountain mist",
    image: "/images/tea-plantation.jpg",
    bestMonths: "Jan – Apr & Aug",
    travelTimeFromColombo: "~5 hrs drive",
    description:
      "Roll past manicured green tea slopes, heritage colonial estates, strawberry farms, and the dramatic cliff views of Horton Plains National Park.",
    topAttractions: [
      "Pedro & Damro Tea Estates",
      "Horton Plains & World's End",
      "Gregory Lake",
      "Lover's Leap Waterfall",
    ],
    featured: true,
  },
  {
    slug: "colombo",
    name: "Colombo",
    region: "Western Province",
    tagline: "Cosmopolitan coastal gateway & our home base",
    image: "/images/colombo-skyline.jpg",
    bestMonths: "Dec – Apr",
    travelTimeFromColombo: "City Center (45 min from CMB)",
    description:
      "Where colonial heritage meets contemporary dining, vibrant markets, rooftop ocean views, and CalloTravel's own Colombo 06 office on Galle Road.",
    topAttractions: [
      "Galle Face Green Sunset",
      "Gangaramaya Temple",
      "Pettah Spice & Craft Markets",
      "Colombo Lotus Tower & Fine Dining",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    title: "Scenic Blue Train Journeys",
    category: "Rail & Highlands",
    location: "Kandy → Nanu Oya → Ella",
    description:
      "Glide past misty tea valleys, pine forests, and stone viaducts with pre-arranged seats and seamless luggage transfer by your chauffeur.",
    image: "/images/ella-train.jpg",
  },
  {
    title: "Private 4x4 Wildlife Safaris",
    category: "Nature & Wildlife",
    location: "Yala, Udawalawe & Minneriya",
    description:
      "Ethical, unhurried game drives led by seasoned local trackers targeting leopards, wild elephants, and endemic birds.",
    image: "/images/yala-safari.jpg",
  },
  {
    title: "Ceylon Tea Estate Trails",
    category: "Heritage & Culinary",
    location: "Nuwara Eliya & Hatton",
    description:
      "Walk fragrant emerald slopes with tea planters, learn orthodox leaf processing, and savor freshly brewed single-estate infusions.",
    image: "/images/tea-plantation.jpg",
  },
  {
    title: "UNESCO Ancient Kingdoms",
    category: "Culture & History",
    location: "Sigiriya, Kandy & Galle Fort",
    description:
      "Step inside 2,500 years of living heritage—from hilltop royal palaces and gilded cave temples to coastal Dutch ramparts.",
    image: "/images/kandy-temple.jpg",
  },
];

export const SEASON_GUIDE: SeasonRegion[] = [
  {
    region: "West & South Coast",
    highlights: "Colombo, Bentota, Galle Fort, Mirissa & Weligama",
    bestMonths: "December – April",
    months: [1, 2, 3, 4, 12],
    summary:
      "Calm turquoise seas, golden sunshine, ideal beach conditions, and prime blue-whale watching off Mirissa.",
  },
  {
    region: "Central Highlands & Tea Country",
    highlights: "Kandy, Nuwara Eliya, Hatton & Ella",
    bestMonths: "January – April & July – September",
    months: [1, 2, 3, 4, 7, 8, 9],
    summary:
      "Crisp clear mountain mornings for scenic train rides, Horton Plains hikes, and bright emerald tea landscapes.",
  },
  {
    region: "Cultural Triangle & Ancient Cities",
    highlights: "Sigiriya, Dambulla, Polonnaruwa & Anuradhapura",
    bestMonths: "January – September",
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    summary:
      "Warm, mostly dry exploration of rock fortresses and ancient capitals, plus the famous Minneriya elephant gathering (Jul–Oct).",
  },
  {
    region: "East Coast & Marine Bays",
    highlights: "Trincomalee, Nilaveli, Pasikudah & Arugam Bay",
    bestMonths: "May – September",
    months: [5, 6, 7, 8, 9],
    summary:
      "Glass-clear snorkeling at Pigeon Island, calm shallow swimming lagoons, and world-class surf breaks in Arugam Bay.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Hannah & Liam Gallagher",
    origin: "London, United Kingdom",
    tour: "Classic Sri Lanka Grand Tour (10 Days)",
    quote:
      "CalloTravel handled every single detail with warmth and precision. From our sunrise climb at Sigiriya to reserved seats on the Ella train and a leopard sighting within an hour at Yala, our chauffeur-guide felt like family.",
    rating: 5,
  },
  {
    name: "Dr. Meera Nair",
    origin: "Singapore",
    tour: "Emerald Highlands & Tea Trail (6 Days)",
    quote:
      "Having a real Colombo-based team made all the difference. When we wanted to add an extra night in a Nuwara Eliya tea bungalow, CalloTravel rearranged everything effortlessly within an hour.",
    rating: 5,
  },
  {
    name: "Lukas & Sophie Weber",
    origin: "Zurich, Switzerland",
    tour: "Southern Coast & Boutique Honeymoon (8 Days)",
    quote:
      "Every boutique hotel felt hand-selected just for us. Watching the sunset from Galle Fort ramparts and enjoying our private Yala camp dinner were highlights we will remember forever.",
    rating: 5,
  },
];
