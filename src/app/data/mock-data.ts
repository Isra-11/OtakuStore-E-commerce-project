import { Category } from '../models/cartegory.model';
import { Product } from '../models/product.model';

export const CATEGORIES: Category[] = [
  { id: 1, name: 'T-shirts', image: 'assets/tsh.jpg', description: 'Anime-inspired T-shirts for fans.' },
  { id: 2, name: 'Cosplay', image: 'assets/images/cos.jpg', description: 'Dress like your favorite anime character!' },
  { id: 3, name: 'Stickers', image: 'assets/images/stickers.jpg', description: 'Decorate your laptop, phone, or notebook.' },
  { id: 4, name: 'Accessories', image: 'assets/accessory.jpg', description: 'Anime accessories and goodies.' },
  { id: 5, name: 'School Bags', image: 'assets/bags.jpg', description: 'Stylish anime-themed backpacks.' },
  { id: 6, name: 'Figures', image: 'assets/figures.jpg', description: 'Collectible figures of your favorite heroes.' },
  { id: 7, name: 'Manga', image: 'assets/manga.jpg', description: 'Original manga volumes and collections.' },
  { id: 8, name: 'Mugs', image: 'assets/images/Mugs.png', description: 'Ceramic mugs with anime prints.' },
  { id: 9, name: 'Keychains', image: 'assets/images/Keychains.jpg', description: 'Cute keychains from popular series.' }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Naruto T-shirt',
    description: 'Orange cotton T-shirt with Naruto Uzumaki print.',
    price: 25,
    image: 'assets/images/n1.jpg',
    category: 'T-shirts',
    rating: 3,
    stock: 10,
    isFeatured: true,
    images: ['assets/images/n1.jpg','assets/images/n11.jpg','assets/images/n111.jpg'],
    specs: ['100% cotton', 'Sizes: S–XL', 'Machine washable'],
    reviews: [
      { user: 'Sarra', comment: 'Great quality!', rating: 5 },
      { user: 'sami', comment: 'Comfortable and cool.', rating: 4 }
    ]
  },
  {
    id: 2,
    name: 'Luffy Cosplay Hat',
    description: 'Straw hat just like Monkey D. Luffy’s!',
    price: 18,
    image: 'assets/images/p2.jpg',
    category: 'Cosplay',
    rating: 2,
    stock: 5,
    isFeatured: true,
    images: ['assets/images/p2.jpg','assets/images/p22222.jpg','assets/images/p222.jpg'],
    specs: ['Natural straw material', 'One size fits all', 'Lightweight and durable'],
    reviews: [
      { user: 'Ali', comment: 'Perfect for my Luffy cosplay!', rating: 5 },
      { user: 'Asma', comment: 'A bit small but looks authentic.', rating: 4 }
    ]
  },
  {
    id: 3,
    name: 'Demon Slayer Stickers Pack',
    description: '50 high-quality vinyl stickers of Tanjiro, Nezuko, and more.',
    price: 10,
    image: 'assets/images/p3.jpg',
    category: 'Stickers',
    rating: 4,
    stock: 20,
    isFeatured: true,
    images: ['assets/images/p3.jpg','assets/images/p33.jpg','assets/images/p333.jpg'],
    specs: ['Waterproof vinyl', '50 unique designs', 'Easy to peel and stick'],
    reviews: [
      { user: 'Rami', comment: 'They stick well on my laptop!', rating: 5 },
      { user: 'Ranim', comment: 'Cool stickers, great colors.', rating: 5 }
    ]
  },
  {
    id: 4,
    name: 'Attack on Titan Keychain',
    description: 'Metal keychain with the Scout Regiment logo.',
    price: 7,
    image: 'assets/images/p4.jpg',
    category: 'Keychains',
    rating: 5,
    stock: 30,
    isFeatured: true,
    images: ['assets/images/p4.jpg','assets/images/p44.jpg','assets/images/p444.jpg'],
    specs: ['Stainless steel', 'Double-sided engraving', 'Anti-rust finish'],
    reviews: [
      { user: 'Mohamed', comment: 'Love it! Feels premium.', rating: 5 },
      { user: 'Manel', comment: 'Nice detail, durable keychain.', rating: 4 }
    ]
  },
  {
    id: 5,
    name: 'My Hero Academia Backpack',
    description: 'Durable school bag with MHA symbols.',
    price: 45,
    image: 'assets/images/p5.jpg',
    category: 'School Bags',
    rating: 5,
    stock: 8,
    isFeatured: true,
    images: ['assets/images/p5.jpg','assets/images/p55.jpg','assets/images/p555.jpg'],
    specs: ['Water-resistant fabric', 'Multiple compartments', 'Adjustable straps'],
    reviews: [
      { user: 'Rawen', comment: 'Perfect for school!', rating: 5 },
      { user: 'Mariem', comment: 'Strong and spacious.', rating: 4 }
    ]
  },
  {
    id: 6,
    name: 'One Piece Mug',
    description: 'Ceramic mug featuring Luffy and the Straw Hat crew.',
    price: 15,
    image: 'assets/images/p6.jpg',
    category: 'Mugs',
    rating: 5,
    stock: 15,
    isFeatured: true,
    images: ['assets/images/p6.jpg','assets/images/p66.jpg','assets/images/p666.jpg'],
    specs: ['350ml capacity', 'Dishwasher safe', 'High-quality print'],
    reviews: [
      { user: 'Souha', comment: 'Perfect for morning coffee!', rating: 5 },
      { user: 'Kamel', comment: 'Good size and great design.', rating: 4 }
    ]
  },
  {
    id: 7,
    name: 'Sasuke Action Figure',
    description: 'Detailed Sasuke Uchiha figure (15 cm).',
    price: 60,
    image: 'assets/images/p7.jpg',
    category: 'Figures',
    rating: 5,
    stock: 6,
    isFeatured: true,
    images: ['assets/images/p7.jpg','assets/images/p77.jpg','assets/images/p777.jpg'],
    specs: ['PVC material', '15cm height', 'Articulated joints'],
    reviews: [
      { user: 'Naruto', comment: 'Looks exactly like Sasuke!', rating: 5 },
      { user: 'Kakashi', comment: 'High-quality sculpt.', rating: 5 }
    ]
  },
  {
    id: 8,
    name: 'Demon Slayer Volume 1',
    description: 'Original manga volume in English.',
    price: 12,
    image: 'assets/images/p8.jpg',
    category: 'Manga',
    rating: 5,
    stock: 25,
    isFeatured: true,
    images: ['assets/images/p8.jpg','assets/images/p88.jpg','assets/images/p888.jpg'],
    specs: ['English version', '192 pages', 'High-quality print paper'],
    reviews: [
      { user: 'Khali', comment: 'Great story and print quality.', rating: 5 },
      { user: 'Kawther', comment: 'Fast delivery, awesome book.', rating: 5 }
    ]
  },
  {
    id: 9,
    name: 'Anime Bracelet Set',
    description: 'Set of 3 adjustable anime-themed bracelets.',
    price: 8,
    image: 'assets/images/p91.jpg',
    category: 'Accessories',
    rating: 4,
    stock: 12,
    isFeatured: true,
    images: ['assets/images/p91.jpg','assets/images/p99.jpg','assets/images/p999.jpg'],
    specs: ['Adjustable size', 'Leather and metal', 'Set of 3 designs'],
    reviews: [
      { user: 'Hela', comment: 'Cute and fits perfectly!', rating: 5 },
      { user: 'Ahmed', comment: 'Nice colors and good quality.', rating: 4 }
    ]
  },
  {
    id: 10,
    name: 'Tokyo Ghoul Hoodie',
    description: 'Comfortable hoodie featuring Kaneki Ken mask print.',
    price: 40,
    image: 'assets/images/p10.jpg',
    category: 'T-shirts',
    rating: 4,
    stock: 15,
    isFeatured: true,
    images: ['assets/images/p10.jpg','assets/images/p100.jpg','assets/images/p1000.jpg'],
    specs: ['Poly-cotton blend', 'Front pocket', 'Available in black and white'],
    reviews: [
      { user: 'Youssef', comment: 'Really comfy and stylish.', rating: 5 },
      { user: 'Nour', comment: 'Print quality is amazing.', rating: 4 }
    ]
  },
  {
    id: 11,
    name: 'Nezuko Cosplay Dress',
    description: 'Beautiful pink Nezuko Kamado cosplay outfit.',
    price: 70,
    image: 'assets/images/p11.jpg',
    category: 'Cosplay',
    rating: 5,
    stock: 5,
    specs: ['Includes kimono, belt, and socks', 'High-quality fabric', 'Available in multiple sizes'],
    reviews: [
      { user: 'Imen', comment: 'So accurate and beautiful!', rating: 5 },
      { user: 'Nada', comment: 'Loved the details.', rating: 4 }
    ]
  },
  {
    id: 12,
    name: 'One Piece Sticker Pack',
    description: '60 colorful stickers from One Piece series.',
    price: 9,
    image: 'assets/images/p12.jpg',
    category: 'Stickers',
    rating: 4,
    stock: 40,
    specs: ['Vinyl material', 'Waterproof', 'Reusable'],
    reviews: [
      { user: 'Rania', comment: 'Nice variety and quality.', rating: 5 },
      { user: 'Omar', comment: 'Loved them for my notebook.', rating: 4 }
    ]
  },
  {
    id: 13,
    name: 'Itachi Uchiha Necklace',
    description: 'Necklace with Akatsuki symbol pendant.',
    price: 20,
    image: 'assets/images/p13.jpg',
    category: 'Accessories',
    rating: 5,
    stock: 10,
    specs: ['Metal alloy', 'Adjustable chain', 'Engraved symbol'],
    reviews: [
      { user: 'Layla', comment: 'Looks fantastic!', rating: 5 },
      { user: 'Nizar', comment: 'Great gift for fans.', rating: 4 }
    ]
  },
  {
    id: 14,
    name: 'Ghibli Backpack',
    description: 'Cute Totoro and Spirited Away themed bag.',
    price: 50,
    image: 'assets/images/p14.jpg',
    category: 'School Bags',
    rating: 3,
    stock: 7,
    specs: ['Waterproof nylon', 'Padded back', 'Adjustable straps'],
    reviews: [
      { user: 'Amal', comment: 'Super cute and comfy!', rating: 5 },
      { user: 'Rayen', comment: 'Love the Ghibli theme.', rating: 5 }
    ]
  },
  {
    id: 15,
    name: 'Dragon Ball Mug',
    description: 'Orange ceramic mug with Goku print.',
    price: 14,
    image: 'assets/images/p15.jpg',
    category: 'Mugs',
    rating: 1,
    stock: 20,
    specs: ['350ml', 'Dishwasher safe', 'Heat resistant'],
    reviews: [
      { user: 'Salma', comment: 'Perfect size and color!', rating: 5 },
      { user: 'Amine', comment: 'Arrived well packed.', rating: 4 }
    ]
  },
  {
    id: 16,
    name: 'Tanjiro Action Figure',
    description: 'Detailed Demon Slayer figure (18 cm).',
    price: 65,
    image: 'assets/images/p16.jpg',
    category: 'Figures',
    rating: 2,
    stock: 5,
    specs: ['PVC material', 'Detachable base', 'Painted manually'],
    reviews: [
      { user: 'Farah', comment: 'Incredible details!', rating: 5 },
      { user: 'Bilel', comment: 'Worth every cent.', rating: 5 }
    ]
  },
  {
    id: 17,
    name: 'Jujutsu Kaisen Volume 2',
    description: 'Follow Yuji Itadori’s next adventure.',
    price: 13,
    image: 'assets/images/p17.jpg',
    category: 'Manga',
    rating: 4,
    stock: 18,
    specs: ['Soft cover', 'English text', 'Full-color art pages'],
    reviews: [
      { user: 'Lina', comment: 'Fast delivery, great manga.', rating: 5 },
      { user: 'Hedi', comment: 'Love the story!', rating: 5 }
    ]
  },
  {
    id: 18,
    name: 'Naruto Shuriken Keychain',
    description: 'Mini replica of Naruto’s shuriken.',
    price: 6,
    image: 'assets/images/p18.jpg',
    category: 'Keychains',
    rating: 5,
    stock: 25,
    specs: ['Metal finish', 'Compact size', 'Strong ring'],
    reviews: [
      { user: 'Aymen', comment: 'Looks sharp and authentic.', rating: 5 },
      { user: 'Sara', comment: 'Good quality for price.', rating: 4 }
    ]
  },
  {
    id: 19,
    name: 'Demon Slayer Earrings',
    description: 'Replica of Tanjiro’s hanafuda earrings.',
    price: 22,
    image: 'assets/images/p19.jpg',
    category: 'Accessories',
    rating: 5,
    stock: 15,
    specs: ['Stainless steel', 'Hypoallergenic', 'Includes gift box'],
    reviews: [
      { user: 'Ines', comment: 'Exactly like in the anime!', rating: 5 },
      { user: 'Marwen', comment: 'High quality.', rating: 5 }
    ]
  }
];
