import categoriesJson from "./categories.json";
import productsJson from "./products.json";
import siteDataJson from "./siteData.json";
import type {
  Category,
  Product,
  Brand,
  BlogArticle,
  OfferItem,
  ServiceItem,
  CustomerReview,
  FaqItem,
} from "@/types";

export const CATEGORIES: Category[] = categoriesJson as Category[];
export const PRODUCTS: Product[] = productsJson as Product[];

export const SITE_DATA = siteDataJson as {
  store: {
    name: string;
    tagline: string;
    address: string;
    shortLocation: string;
    phone: string;
    email: string;
    hours: string;
    license: string;
  };
  locations: string[];
  brands: Brand[];
  offers: OfferItem[];
  reviews: CustomerReview[];
  blogs: BlogArticle[];
  services: ServiceItem[];
  faqs: FaqItem[];
};
