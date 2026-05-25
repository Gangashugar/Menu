export interface DeliveryAddress {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export enum PaymentMethod {
  CASH_ON_DELIVERY = 'CASH_ON_DELIVERY',
  UPI = 'UPI',
  CARD = 'CARD'
}

export interface PaymentDetails {
  method: PaymentMethod;
  upiId?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  deliveryAddress: DeliveryAddress;
  paymentDetails: PaymentDetails;
  subtotal: number;
  shipping: number;
  tax: number;
  totalAmount: number;
  status: string;
  createdAt: Date;
  estimatedDelivery?: Date;
}

export interface CreateOrderRequest {
  items: OrderItem[];
  deliveryAddress: DeliveryAddress;
  paymentDetails: PaymentDetails;
}

export interface OrderResponse {
  success: boolean;
  message: string;
  order?: Order;
}
