export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  group: "Medicines" | "Wellness & Care" | "Devices & First Aid" | "Personal & Baby";
}

export type ProductTag =
  | "popular"
  | "bestseller"
  | "featured"
  | "trending"
  | "seasonal"
  | "doctor-recommended"
  | "healthcare";

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categoryId: string;
  categoryName: string;
  price: number;
  mrp: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  composition: string;
  usage: string;
  manufacturer: string;
  storage: string;
  stock: number;
  packSize: string;
  isPrescriptionRequired: boolean;
  tags: ProductTag[];
  reviews: ProductReview[];
}

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  specialty: string;
  productCount: number;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface OfferItem {
  id: string;
  title: string;
  code: string;
  discountText: string;
  description: string;
  validTill: string;
  category: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type TentServiceCategory =
  | "Tent & Infrastructure"
  | "Wedding Services"
  | "Event Services"
  | "Catering & Dining"
  | "Lighting & Sound";

export interface TentService {
  id: string;
  slug: string;
  name: string;
  category: TentServiceCategory;
  shortDesc: string;
  fullDesc: string;
  image: string;
  capacityOrSpec: string;
  highlights: string[];
  popular?: boolean;
}

export interface TentEventShowcase {
  id: string;
  title: string;
  eventType: string;
  location: string;
  guests: string;
  image: string;
  summary: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  division: "Chauhan Pharma" | "Chauhan Tent House";
  category: string;
  image: string;
}
