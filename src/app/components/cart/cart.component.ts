import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart.model';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, CartItemComponent, MatProgressSpinnerModule, MatSnackBarModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart: Cart = { items: [], totalItems: 0, totalAmount: 0 };
  loading = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getCart().subscribe(cart => {
      this.cart = cart;
    });
  }

  onQuantityChange(event: { cartItemId: string; quantity: number }): void {
    this.loading = true;
    this.cartService.updateCartItem(event.cartItemId, event.quantity).subscribe({
      next: () => {
        this.loading = false;
      },
      error: (error) => {
        console.error('Error updating cart item:', error);
        this.loading = false;
      }
    });
  }

  onRemove(cartItemId: string): void {
    this.loading = true;
    this.cartService.removeFromCart(cartItemId).subscribe({
      next: () => {
        this.loading = false;
      },
      error: (error) => {
        console.error('Error removing cart item:', error);
        this.loading = false;
      }
    });
  }

  onClearCart(): void {
    this.cartService.clearCart();
  }

  buyNow(): void {
    if (this.cart.items.length === 0) {
      this.snackBar.open('Cart is empty', 'OK', { duration: 2000 });
      return;
    }

    this.loading = true;

    const orderItems = this.cart.items.map(i => ({
      productId: i.productId,
      productName: i.product.name,
      productImage: i.product.image,
      quantity: i.quantity,
      price: i.product.price,
      subtotal: i.price
    }));

    const mockRequest = {
      items: orderItems,
      deliveryAddress: {
        name: 'Guest',
        phone: '0000000000',
        address: 'N/A',
        city: 'N/A',
        state: 'N/A',
        pincode: '000000'
      },
      paymentDetails: { method: 'CASH_ON_DELIVERY' }
    } as any;

    this.orderService.createOrder(mockRequest).subscribe({
      next: (res) => {
        this.loading = false;
        if (res && res.order) {
          this.cartService.clearCart();
          this.snackBar.open('Order placed successfully', 'OK', { duration: 2500 });
          this.router.navigate(['/order-confirmation', res.order.id]);
        }
      },
      error: (err) => {
        console.error('Order error', err);
        this.loading = false;
        this.snackBar.open('Failed to place order', 'OK', { duration: 2500 });
      }
    });
  }
}
