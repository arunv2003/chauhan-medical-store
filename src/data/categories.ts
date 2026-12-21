export interface CategoryItem {
  id: string;
  title: string;
  group: "Medicines" | "Wellness & Care" | "Devices & First Aid";
  description: string;
  image: string;
  badge: string;
  popularItems: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: "prescription-medicines",
    title: "Prescription Medicines",
    group: "Medicines",
    description:
      "Authentic, batch-verified allopathic medicines for acute and chronic care including diabetes, blood pressure, cardiac, and pediatric prescriptions.",
    image: "/images/cat-prescription.webp",
    badge: "Rx Verified",
    popularItems: [
      "Antibiotics & Fever Care",
      "Diabetes & Blood Pressure",
      "Cardiac & Thyroid Care",
      "Pediatric Syrups & Drops",
    ],
  },
  {
    id: "vitamins-wellness",
    title: "Vitamins & Daily Wellness",
    group: "Wellness & Care",
    description:
      "Daily multivitamins, calcium & bone health, immunity boosters, protein nutrition, and energy supplements for all age groups.",
    image: "/images/cat-wellness.webp",
    badge: "Immunity & Nutrition",
    popularItems: [
      "Multivitamin Tablets",
      "Vitamin D3 & Calcium",
      "Protein & Energy Powders",
      "Iron & Folic Acid",
    ],
  },
  {
    id: "health-devices",
    title: "Health Devices & Diagnostics",
    group: "Devices & First Aid",
    description:
      "Reliable home monitoring devices and diagnostic equipment to track your family's health accurately every day.",
    image: "/images/cat-devices.webp",
    badge: "Home Diagnostics",
    popularItems: [
      "Digital BP Monitors",
      "Glucometers & Test Strips",
      "Infrared Thermometers",
      "Pulse Oximeters & Nebulizers",
    ],
  },
  {
    id: "baby-mother-care",
    title: "Baby & Mother Care",
    group: "Wellness & Care",
    description:
      "Gentle, dermatologist-tested baby skincare, infant nutrition, diapers, feeding essentials, and prenatal/postnatal care.",
    image: "/images/cat-baby-care.webp",
    badge: "Gentle Care",
    popularItems: [
      "Baby Lotions & Powders",
      "Diapers & Rash Creams",
      "Infant Formula & Cerelac",
      "Maternal Supplements",
    ],
  },
  {
    id: "ayurvedic-herbal",
    title: "Ayurvedic & Herbal Care",
    group: "Wellness & Care",
    description:
      "Trusted classical Ayurvedic formulations, herbal tonics, digestive care, joint pain oils, and natural immunity boosters.",
    image: "/images/cat-ayurvedic.webp",
    badge: "Natural & Herbal",
    popularItems: [
      "Chyawanprash & Tonics",
      "Herbal Cough & Cold",
      "Joint & Muscle Pain Oils",
      "Digestive & Liver Care",
    ],
  },
  {
    id: "first-aid-hygiene",
    title: "First Aid & Personal Hygiene",
    group: "Devices & First Aid",
    description:
      "Essential first-aid kits, sterile dressings, antiseptics, masks, sanitizers, and everyday personal hygiene products.",
    image: "/images/cat-firstaid.webp",
    badge: "Emergency Ready",
    popularItems: [
      "First Aid Kits & Bandages",
      "Antiseptic Liquids & Creams",
      "Cotton, Gauze & Tapes",
      "Sanitizers & Masks",
    ],
  },
];
