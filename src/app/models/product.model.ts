export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock?: number; // optionnel : quantité disponible
  rating?: number; // optionnel : note moyenne
  isFeatured?: boolean; // optionnel : produit mis en avant
}
