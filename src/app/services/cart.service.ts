import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { Cart, CartItem, Product } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>({ items: [], totalItems: 0, totalAmount: 0 });
  public cart$ = this.cartSubject.asObservable();

  constructor() {
    this.loadCartFromStorage();
  }

  private loadCartFromStorage(): void {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        const cart: Cart = JSON.parse(storedCart);
        this.cartSubject.next(cart);
      } catch (e) {
        console.error('Error parsing cart from storage:', e);
      }
    }
  }

  private saveCartToStorage(cart: Cart): void {
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  private updateCart(cart: Cart): void {
    this.cartSubject.next(cart);
    this.saveCartToStorage(cart);
  }

  getCart(): Observable<Cart> {
    return this.cart$;
  }

  getCartValue(): Cart {
    return this.cartSubject.value;
  }

  addToCart(product: Product, quantity: number = 1): Observable<any> {
    this.addToCartLocal(product, quantity);
    return of({ success: true });
  }

  addToCartLocal(product: Product, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.items.find(item => item.productId === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.price = product.price * existingItem.quantity;
    } else {
      const newItem: CartItem = {
        productId: product.id,
        product: product,
        quantity: quantity,
        price: product.price * quantity
      };
      currentCart.items.push(newItem);
    }

    this.calculateTotals(currentCart);
  }

  updateCartItem(cartItemId: string, quantity: number): Observable<any> {
    this.updateCartItemLocal(cartItemId, quantity);
    return of({ success: true });
  }

  updateCartItemLocal(cartItemId: string, quantity: number): void {
    const currentCart = this.cartSubject.value;
    const item = currentCart.items.find(item => item.productId === cartItemId);

    if (item) {
      if (quantity <= 0) {
        this.removeFromCartLocal(cartItemId);
      } else {
        item.quantity = quantity;
        item.price = item.product.price * quantity;
        this.calculateTotals(currentCart);
      }
    }
  }

  removeFromCart(cartItemId: string): Observable<any> {
    this.removeFromCartLocal(cartItemId);
    return of({ success: true });
  }

  removeFromCartLocal(cartItemId: string): void {
    const currentCart = this.cartSubject.value;
    currentCart.items = currentCart.items.filter(item => item.productId !== cartItemId);
    this.calculateTotals(currentCart);
  }

  clearCart(): void {
    const emptyCart: Cart = { items: [], totalItems: 0, totalAmount: 0 };
    this.updateCart(emptyCart);
  }

  private calculateTotals(cart: Cart): void {
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalAmount = cart.items.reduce((sum, item) => sum + item.price, 0);
    this.updateCart(cart);
  }

  getCartItemCount(): number {
    return this.cartSubject.value.totalItems;
  }

  getCartTotalAmount(): number {
    return this.cartSubject.value.totalAmount;
  }

  private handleError(error: any): Observable<never> {
    console.error('Cart Service Error:', error);
    return throwError(() => error);
  }
}
