import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Order } from '../../models/order.model';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private latestOrderSubject = new BehaviorSubject<Order | null>(null);
  latestOrder$ = this.latestOrderSubject.asObservable();

  constructor(private authService: AuthService) {
    const latest = this.getOrders()[0] ?? null;
    this.latestOrderSubject.next(latest);
  }

  private getStorageKey(): string {
    const currentUser = this.authService.getCurrentUser();
    return currentUser ? `orders_${currentUser.email}` : 'orders_guest';
  }

  private persist(orders: Order[]): void {
    localStorage.setItem(this.getStorageKey(), JSON.stringify(orders));
  }

  private read(): Order[] {
    const raw = localStorage.getItem(this.getStorageKey());
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as Order[];
    } catch (error) {
      console.error('Failed to parse orders from storage', error);
      return [];
    }
  }

  recordOrder(order: Order): void {
    const orders = this.read();
    orders.unshift(order);
    this.persist(orders);
    this.latestOrderSubject.next(order);
  }

  getOrders(): Order[] {
    const orders = this.read();
    this.latestOrderSubject.next(orders[0] ?? null);
    return orders;
  }

  getLatestOrder(): Order | null {
    return this.latestOrderSubject.getValue();
  }

  getOrderById(orderId: string): Order | undefined {
    return this.read().find((order) => order.id === orderId);
  }

  clearLatestOrder(): void {
    this.latestOrderSubject.next(null);
  }
}

