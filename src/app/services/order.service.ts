import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Order, CreateOrderRequest, OrderResponse } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private storageKey = 'orders';

  constructor() {}

  createOrder(orderRequest: CreateOrderRequest): Observable<OrderResponse> {
    try {
      const orders = this.loadOrders();
      const id = 'ORD-' + Date.now();
      const subtotal = orderRequest.items.reduce((s, i) => s + i.subtotal, 0);
      const shipping = 0;
      const tax = Math.round(subtotal * 0.05 * 100) / 100;
      const totalAmount = Math.round((subtotal + shipping + tax) * 100) / 100;

      const order: Order = {
        id,
        items: orderRequest.items,
        deliveryAddress: orderRequest.deliveryAddress,
        paymentDetails: orderRequest.paymentDetails,
        subtotal,
        shipping,
        tax,
        totalAmount,
        status: 'CONFIRMED',
        createdAt: new Date()
      };

      orders.push(order);
      localStorage.setItem(this.storageKey, JSON.stringify(orders));

      return of({ success: true, message: 'Order created', order });
    } catch (e) {
      return throwError(() => 'Failed to create order');
    }
  }

  getOrder(orderId: string): Observable<Order> {
    const orders = this.loadOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      return of(order);
    }
    return throwError(() => 'Order not found');
  }

  getOrders(): Observable<Order[]> {
    return of(this.loadOrders());
  }

  private loadOrders(): Order[] {
    const json = localStorage.getItem(this.storageKey);
    if (!json) return [];
    try {
      const items = JSON.parse(json) as Order[];
      // Convert createdAt to Date objects
      return items.map(i => ({ ...i, createdAt: new Date(i.createdAt) }));
    } catch {
      return [];
    }
  }
}
