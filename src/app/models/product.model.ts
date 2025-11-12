export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock?: number; 
  rating?: number; 
  isFeatured?: boolean; 
  quantity?: number;
  specs?: string[]; 
  images?: string[];
  reviews?: { user: string; comment: string; rating: number }[];

}
