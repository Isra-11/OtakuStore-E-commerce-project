import { Category } from '../models/cartegory.model';
import { Product } from '../models/product.model';

export const CATEGORIES: Category[] = [
  { id: 1, name: 'T-shirts', image: 'assets/images/n1.jpg', description: 'Anime-inspired T-shirts for fans.' },
  { id: 2, name: 'Cosplay', image: 'assets/images/cosplay.png', description: 'Dress like your favorite anime character!' },
  { id: 3, name: 'Stickers', image: 'assets/images/stickers.jpg', description: 'Decorate your laptop, phone, or notebook.' },
  { id: 4, name: 'Accessories', image: 'assets/images/accessories.jpg', description: 'Anime accessories and goodies.' },
  { id: 5, name: 'School Bags', image: 'assets/images/bag.jpg', description: 'Stylish anime-themed backpacks.' },
  { id: 6, name: 'Figures', image: 'assets/images/figures.jpg', description: 'Collectible figures of your favorite heroes.' },
  { id: 7, name: 'Manga', image: 'assets/images/manga.jpg', description: 'Original manga volumes and collections.' },
  { id: 8, name: 'Mugs', image: 'assets/images/mug.jpg', description: 'Ceramic mugs with anime prints.' },
  { id: 9, name: 'Keychains', image: 'assets/images/keychain.jpg', description: 'Cute keychains from popular series.' }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Naruto T-shirt',
    description: 'Orange cotton T-shirt with Naruto Uzumaki print.',
    price: 25,
    image: 'assets/images/n1.jpg',
    category: 'T-shirts',
    rating: 4.8,
    stock: 10,
    isFeatured: true
  },
  {
    id: 2,
    name: 'Luffy Cosplay Hat',
    description: 'Straw hat just like Monkey D. Luffy’s!',
    price: 18,
    image: 'assets/images/cosplay.png',
    category: 'Cosplay',
    rating: 4.7,
    stock: 5,
    isFeatured: true
  },
  {
    id: 3,
    name: 'Demon Slayer Stickers Pack',
    description: '50 high-quality vinyl stickers of Tanjiro, Nezuko, and more.',
    price: 10,
    image: 'assets/images/stickers.jpg',
    category: 'Stickers',
    rating: 4.9,
    stock: 20
  },
  {
    id: 4,
    name: 'Attack on Titan Keychain',
    description: 'Metal keychain with the Scout Regiment logo.',
    price: 7,
    image: 'assets/images/keychain.jpg',
    category: 'Keychains',
    rating: 4.5,
    stock: 30
  },
  {
    id: 5,
    name: 'My Hero Academia Backpack',
    description: 'Durable school bag with MHA symbols.',
    price: 45,
    image: 'assets/images/bag.jpg',
    category: 'School Bags',
    rating: 4.6,
    stock: 8
  },
  {
    id: 6,
    name: 'One Piece Mug',
    description: 'Ceramic mug featuring Luffy and the Straw Hat crew.',
    price: 15,
    image: 'assets/images/mug.jpg',
    category: 'Mugs',
    rating: 4.8,
    stock: 15,
    isFeatured: true
  },
  {
    id: 7,
    name: 'Sasuke Action Figure',
    description: 'Detailed Sasuke Uchiha figure (15 cm).',
    price: 60,
    image: 'assets/images/figures.jpg',
    category: 'Figures',
    rating: 4.9,
    stock: 6
  },
  {
    id: 8,
    name: 'Demon Slayer Volume 1',
    description: 'Original manga volume in English.',
    price: 12,
    image: 'assets/images/manga.jpg',
    category: 'Manga',
    rating: 4.9,
    stock: 25
  },
  {
    id: 9,
    name: 'Anime Bracelet Set',
    description: 'Set of 3 adjustable anime-themed bracelets.',
    price: 8,
    image: 'assets/images/accessories.jpg',
    category: 'Accessories',
    rating: 4.4,
    stock: 12
  }
];
