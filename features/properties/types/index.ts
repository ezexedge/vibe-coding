export interface Property {
  id: string;
  title: string;
  price: number;
  formattedPrice: string;
  location: string;
  beds: number;
  baths: number;
  area: string; // e.g. "120m²" or "4,200 m²"
  imageUrl: string;
  tag?: string; // e.g. "Exclusive", "New Arrival"
  type: "SALE" | "RENT";
  propertyType: "House" | "Apartment" | "Villa" | "Penthouse";
  featured?: boolean;
}
