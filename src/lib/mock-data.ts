import type { User, Vendor, Product, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const users: User[] = [
  { id: 1, email: 'admin@example.com', password: 'password', name: 'Admin User', isAdmin: true },
  { id: 2, email: 'customer@example.com', password: 'password', name: 'Customer User', isAdmin: false },
];

export const vendors: Vendor[] = [
  { id: 1, name: 'FashionFinds' },
  { id: 2, 'name': 'TechTreasures' },
  { id: 3, name: 'HomeyHabits' },
];

export const products: Product[] = [
  { id: 1, name: 'Leather Handbag', description: 'A stylish and durable leather handbag, perfect for any occasion.', price: 129.99, imageUrl: PlaceHolderImages[0].imageUrl, stock: 15, vendorId: 1 },
  { id: 2, name: 'Modern Smartwatch', description: 'Stay connected with this sleek smartwatch featuring a heart rate monitor and GPS.', price: 249.99, imageUrl: PlaceHolderImages[1].imageUrl, stock: 25, vendorId: 2 },
  { id: 3, name: 'Running Shoes', description: 'Comfortable and lightweight running shoes for your daily workout.', price: 89.99, imageUrl: PlaceHolderImages[2].imageUrl, stock: 50, vendorId: 1 },
  { id: 4, name: 'Wireless Headphones', description: 'Immerse yourself in music with these noise-cancelling wireless headphones.', price: 199.99, imageUrl: PlaceHolderImages[3].imageUrl, stock: 30, vendorId: 2 },
  { id: 5, name: 'Denim Jacket', description: 'A classic denim jacket that never goes out of style.', price: 79.99, imageUrl: PlaceHolderImages[4].imageUrl, stock: 40, vendorId: 1 },
  { id: 6, name: 'Fountain Pen', description: 'An elegant fountain pen for a smooth writing experience.', price: 49.99, imageUrl: PlaceHolderImages[5].imageUrl, stock: 100, vendorId: 3 },
  { id: 7, name: 'DSLR Camera', description: 'Capture stunning photos with this professional-grade DSLR camera.', price: 899.99, imageUrl: PlaceHolderImages[6].imageUrl, stock: 10, vendorId: 2 },
  { id: 8, name: 'Minimalist Wallet', description: 'A sleek and slim wallet made from genuine leather.', price: 39.99, imageUrl: PlaceHolderImages[7].imageUrl, stock: 60, vendorId: 1 },
  { id: 9, name: 'Vintage Turntable', description: 'Enjoy your vinyl collection with this vintage-style turntable.', price: 149.99, imageUrl: PlaceHolderImages[8].imageUrl, stock: 20, vendorId: 3 },
  { id: 10, name: 'Silk Scarf', description: 'A luxurious silk scarf with a beautiful designer print.', price: 69.99, imageUrl: PlaceHolderImages[9].imageUrl, stock: 35, vendorId: 1 },
  { id: 11, name: 'Gaming Mouse', description: 'A high-performance gaming mouse with customizable RGB lighting.', price: 59.99, imageUrl: PlaceHolderImages[10].imageUrl, stock: 45, vendorId: 2 },
  { id: 12, name: 'Scented Candles Set', description: 'A set of three aromatic scented candles to create a relaxing atmosphere.', price: 29.99, imageUrl: PlaceHolderImages[11].imageUrl, stock: 80, vendorId: 3 },
];

export const orders: Order[] = [];
