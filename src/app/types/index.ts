export interface Property {
  coordinates: { lat: number; lng: number; };
  _id: string;
  title: string;
  description: string;
  price: number;
  location: {
    city: string;
    state: string;
    pincode: string;
  };
  propertyType: string;
  bedrooms: number;
  images: string[];
  listedDate: string;
}

export interface Filters {
  city: string;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: string;
  minBedrooms?: number;
}
