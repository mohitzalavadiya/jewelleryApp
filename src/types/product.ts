export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  collection?: string;
  image: string;
  secondaryImage?: string;
  description: string;
  rating?: number;
  reviews?: number;
  isNewArrival?: boolean;
  isBestseller?: boolean;
}
