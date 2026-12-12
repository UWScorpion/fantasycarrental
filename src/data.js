import car1 from "./images/details-1.jpeg";
// Basic car details-----------------------------
import car2 from "./images/details-2.jpeg";
import car3 from "./images/details-3.jpeg";
import car4 from "./images/details-4.jpeg";
// Premium car details-----------------------------
import car5 from "./images/details-5.jpeg";
import car6 from "./images/details-6.jpeg";
import car7 from "./images/details-7.jpeg";
// Luxury car details-----------------------------
import car8 from "./images/details-8.jpeg";
import car9 from "./images/details-9.jpeg";
import car10 from "./images/details-10.jpeg";

import img1 from "./images/car-1.jpeg";
import img2 from "./images/car-2.jpeg";
import img3 from "./images/car-3.jpeg";
import img4 from "./images/car-4.jpeg";
import img5 from "./images/car-5.jpeg";
import img6 from "./images/car-6.jpeg";
import img7 from "./images/car-7.jpeg";
import img8 from "./images/car-8.jpeg";
import img9 from "./images/car-9.jpeg";
import img10 from "./images/car-10.jpeg";
import img11 from "./images/car-11.jpeg";
import img12 from "./images/car-12.jpeg";

const basicExtras = [
  "Apple CarPlay & Android Auto integration",
  "Adaptive cruise control & lane-keep assist",
  "Dual-zone automatic climate control",
  "Rearview camera with parking sensors",
  "Keyless entry & push-button start",
  "24/7 complimentary roadside assistance",
  "Unlimited local mileage included"
];

const premiumExtras = [
  "Hand-stitched perforated leather interior",
  "Bang & Olufsen / Harman Kardon surround audio",
  "Panoramic glass sunroof & ambient lighting",
  "Heated & ventilated power sport seats",
  "360° surround-view parking camera system",
  "Integrated GPS navigation & live traffic",
  "Complimentary curbside airport delivery"
];

const luxuryExtras = [
  "Bespoke Nappa leather & carbon-fiber cabin",
  "Launch control & adaptive sport suspension",
  "Active exhaust system with drive-mode selector",
  "Dedicated 24/7 personal concierge support",
  "Complimentary white-glove doorstep delivery",
  "Full comprehensive executive insurance option",
  "Pre-trip detailing & custom route curation"
];

export default [
  {
    sys: { id: "1" },
    fields: {
      name: "Economy A",
      slug: "economy-a",
      type: "Basic",
      price: 99,
      size: 200,
      capacity: 6,
      transmission: "Automatic",
      fuel: "Gasoline",
      pets: false,
      smoking: true,
      featured: false,
      description:
        "Refined everyday practicality meets effortless comfort. Ideal for city commutes, business errands, or spacious family getaways with generous cargo room and smooth fuel-efficient performance.",
      extras: basicExtras,
      images: [
        { fields: { file: { url: img1 } } },
        { fields: { file: { url: car2 } } },
        { fields: { file: { url: car3 } } },
        { fields: { file: { url: car4 } } }
      ]
    }
  },
  {
    sys: { id: "2" },
    fields: {
      name: "Economy B",
      slug: "economy-b",
      type: "Basic",
      price: 129,
      size: 250,
      capacity: 6,
      transmission: "Automatic",
      fuel: "Gasoline",
      pets: false,
      smoking: true,
      featured: false,
      description:
        "Designed for relaxed highway cruising and group travel, Economy B delivers a quiet cabin, intuitive infotainment, and responsive handling so every mile feels effortless.",
      extras: basicExtras,
      images: [
        { fields: { file: { url: img2 } } },
        { fields: { file: { url: car2 } } },
        { fields: { file: { url: car3 } } },
        { fields: { file: { url: car4 } } }
      ]
    }
  },
  {
    sys: { id: "3" },
    fields: {
      name: "Economy C",
      slug: "economy-c",
      type: "Basic",
      price: 139,
      size: 300,
      capacity: 5,
      transmission: "Automatic",
      fuel: "Hybrid",
      pets: true,
      smoking: true,
      featured: false,
      description:
        "A versatile, pet-friendly tourer combining elevated ride comfort with modern driver-assistance technology. Perfect for weekend escapes along the coast or extended regional trips.",
      extras: basicExtras,
      images: [
        { fields: { file: { url: img3 } } },
        { fields: { file: { url: car2 } } },
        { fields: { file: { url: car3 } } },
        { fields: { file: { url: car4 } } }
      ]
    }
  },
  {
    sys: { id: "4" },
    fields: {
      name: "Premium A",
      slug: "premium-a",
      type: "Premium",
      price: 299,
      size: 400,
      capacity: 2,
      transmission: "Dual-Clutch",
      fuel: "Premium Unleaded",
      pets: true,
      smoking: true,
      featured: false,
      description:
        "A sculpted two-seater grand tourer crafted for spirited coastal drives. Experience crisp throttle response, precision steering, and an indulgent cockpit finished in fine leather.",
      extras: premiumExtras,
      images: [
        { fields: { file: { url: img4 } } },
        { fields: { file: { url: car5 } } },
        { fields: { file: { url: car6 } } },
        { fields: { file: { url: car7 } } }
      ]
    }
  },
  {
    sys: { id: "5" },
    fields: {
      name: "Premium B",
      slug: "premium-b",
      type: "Premium",
      price: 299,
      size: 300,
      capacity: 4,
      transmission: "Automatic",
      fuel: "Premium Unleaded",
      pets: false,
      smoking: false,
      featured: false,
      description:
        "Executive poise with athletic proportions. Premium B pairs whisper-quiet cabin insulation with four-seat touring comfort—tailored for client meetings, galas, and VIP arrivals.",
      extras: premiumExtras,
      images: [
        { fields: { file: { url: img5 } } },
        { fields: { file: { url: car5 } } },
        { fields: { file: { url: car6 } } },
        { fields: { file: { url: car7 } } }
      ]
    }
  },
  {
    sys: { id: "6" },
    fields: {
      name: "Premium C",
      slug: "premium-c",
      type: "Premium",
      price: 399,
      size: 350,
      capacity: 4,
      transmission: "Automatic",
      fuel: "Turbocharged",
      pets: false,
      smoking: false,
      featured: false,
      description:
        "Commanding road presence meets sophisticated German-inspired engineering. Enjoy turbocharged acceleration, adaptive air suspension, and studio-grade acoustic clarity throughout the cabin.",
      extras: premiumExtras,
      images: [
        { fields: { file: { url: img6 } } },
        { fields: { file: { url: car5 } } },
        { fields: { file: { url: car6 } } },
        { fields: { file: { url: car7 } } }
      ]
    }
  },
  {
    sys: { id: "7" },
    fields: {
      name: "Premium D",
      slug: "premium-d",
      type: "Premium",
      price: 399,
      size: 400,
      capacity: 2,
      transmission: "Dual-Clutch",
      fuel: "Turbocharged",
      pets: true,
      smoking: false,
      featured: false,
      description:
        "Low-slung, agile, and unmistakably dramatic. Premium D turns every boulevard into a runway with razor-sharp cornering dynamics and a driver-focused cockpit.",
      extras: premiumExtras,
      images: [
        { fields: { file: { url: img7 } } },
        { fields: { file: { url: car5 } } },
        { fields: { file: { url: car6 } } },
        { fields: { file: { url: car7 } } }
      ]
    }
  },
  {
    sys: { id: "8" },
    fields: {
      name: "Executive Hybrid",
      slug: "executive-hybrid",
      type: "Basic",
      price: 129,
      size: 500,
      capacity: 4,
      transmission: "Automatic",
      fuel: "Hybrid",
      pets: true,
      smoking: true,
      featured: true,
      description:
        "Our most-requested executive sedan. Blending whisper-quiet hybrid efficiency with sleek metallic styling and generous rear legroom, it is the smart choice for effortless daily luxury.",
      extras: basicExtras,
      images: [
        { fields: { file: { url: img8 } } },
        { fields: { file: { url: car2 } } },
        { fields: { file: { url: car3 } } },
        { fields: { file: { url: car4 } } }
      ]
    }
  },
  {
    sys: { id: "9" },
    fields: {
      name: "Luxury A",
      slug: "luxury-a",
      type: "Luxury",
      price: 599,
      size: 500,
      capacity: 2,
      transmission: "Paddle-Shift DCT",
      fuel: "Premium Unleaded",
      pets: false,
      smoking: false,
      featured: false,
      description:
        "An exotic masterpiece engineered to exhilarate. From its unmistakable exhaust symphony to its hand-finished interior, Luxury A delivers an unforgettable supercar experience.",
      extras: luxuryExtras,
      images: [
        { fields: { file: { url: img9 } } },
        { fields: { file: { url: car8 } } },
        { fields: { file: { url: car9 } } },
        { fields: { file: { url: car10 } } }
      ]
    }
  },
  {
    sys: { id: "10" },
    fields: {
      name: "Luxury B",
      slug: "luxury-b",
      type: "Luxury",
      price: 799,
      size: 550,
      capacity: 2,
      transmission: "Paddle-Shift DCT",
      fuel: "Premium Unleaded",
      pets: false,
      smoking: false,
      featured: false,
      description:
        "The pinnacle of our exotic collection. Track-bred aerodynamics, blistering acceleration, and show-stopping craftsmanship—delivered directly to your hotel, residence, or private terminal.",
      extras: luxuryExtras,
      images: [
        { fields: { file: { url: img10 } } },
        { fields: { file: { url: car8 } } },
        { fields: { file: { url: car9 } } },
        { fields: { file: { url: car10 } } }
      ]
    }
  },
  {
    sys: { id: "11" },
    fields: {
      name: "Premium E",
      slug: "premium-e",
      type: "Premium",
      price: 299,
      size: 600,
      capacity: 4,
      transmission: "Automatic",
      fuel: "Premium Unleaded",
      pets: true,
      smoking: false,
      featured: false,
      description:
        "Balanced luxury for four with sweeping interior finishes and composed all-weather traction. Ideal for mountain resorts, winery weekends, and executive road trips.",
      extras: premiumExtras,
      images: [
        { fields: { file: { url: img11 } } },
        { fields: { file: { url: car5 } } },
        { fields: { file: { url: car6 } } },
        { fields: { file: { url: car7 } } }
      ]
    }
  },
  {
    sys: { id: "12" },
    fields: {
      name: "Signature Spyder",
      slug: "signature-spyder",
      type: "Premium",
      price: 399,
      size: 700,
      capacity: 2,
      transmission: "Automatic",
      fuel: "Plug-In Hybrid",
      pets: true,
      smoking: true,
      featured: true,
      description:
        "Futuristic open-top design meets electrified grand-touring thrills. With dramatic sculptural lines, butterfly presence, and instant hybrid torque, the Signature Spyder steals every spotlight.",
      extras: premiumExtras,
      images: [
        { fields: { file: { url: img12 } } },
        { fields: { file: { url: car5 } } },
        { fields: { file: { url: car6 } } },
        { fields: { file: { url: car7 } } }
      ]
    }
  },
  {
    sys: { id: "13" },
    fields: {
      name: "Flagship Exotic",
      slug: "flagship-exotic",
      type: "Luxury",
      price: 699,
      size: 1000,
      capacity: 2,
      transmission: "Paddle-Shift DCT",
      fuel: "Premium Unleaded",
      pets: true,
      smoking: true,
      featured: true,
      description:
        "Our crown-jewel supercar reserved for milestone celebrations, red-carpet evenings, and pure driving passion. Meticulously maintained and backed by white-glove concierge delivery.",
      extras: luxuryExtras,
      images: [
        { fields: { file: { url: car1 } } },
        { fields: { file: { url: car8 } } },
        { fields: { file: { url: car9 } } },
        { fields: { file: { url: car10 } } }
      ]
    }
  }
];
