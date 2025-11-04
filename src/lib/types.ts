export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  vendorId: number;
};

export type Vendor = {
  id: number;
  name: string;
};

export type User = {
  id: number;
  email: string;
  password?: string; // Should not be sent to client
  name?: string;
  isAdmin: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: number;
  userId: number;
  items: { productId: number; quantity: number; price: number }[];
  total: number;
  status: string;
  createdAt: string;
};

export type UserJwtPayload = {
  id: number;
  email: string;
  isAdmin: boolean;
};
