import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.scss']
})
export class CartItemComponent {
  @Input() cartItem!: CartItem;
  @Output() quantityChange = new EventEmitter<{ cartItemId: string; quantity: number }>();
  @Output() remove = new EventEmitter<string>();

  onQuantityChange(delta: number): void {
    const newQuantity = this.cartItem.quantity + delta;
    if (newQuantity >= 1) {
      this.quantityChange.emit({
        cartItemId: this.cartItem.productId,
        quantity: newQuantity
      });
    }
  }

  onRemove(): void {
    this.remove.emit(this.cartItem.productId);
  }
}
