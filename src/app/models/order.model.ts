import { Product } from './product.model';

export interface OrderItem {
  productId: number;
  name: string;
  image: string;
  quantity: number;
  price: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  country: string;
  postalCode: string;
}

export interface DeliveryMethod {
  id: string;
  label: string;
  description: string;
  cost: number;
  eta: string;
}

export interface PaymentDetails {
  method: 'card' | 'paypal' | 'cod';
  cardholderName?: string;
  cardNumberLast4?: string;
  expiry?: string;
}

export interface OrderSummary {
  subtotal: number;
  shipping: number;
  total: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  delivery: DeliveryMethod;
  payment: PaymentDetails;
  summary: OrderSummary;
}

export function mapProductToOrderItem(product: Product): OrderItem {
  return {
    productId: product.id,
    name: product.name,
    image: product.image,
    quantity: product.quantity || 1,
    price: product.price
  };
}

