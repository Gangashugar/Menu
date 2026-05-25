import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cart } from '../../models/cart.model';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-summary.component.html',
  styleUrls: ['./order-summary.component.scss']
})
export class OrderSummaryComponent {
  @Input() cart!: Cart;

  get subtotal(): number {
    return this.cart.totalAmount;
  }

  get shipping(): number {
    return 0;
  }

  get tax(): number {
    return this.cart.totalAmount * 0.1;
  }

  get total(): number {
    return this.subtotal + this.shipping + this.tax;
  }
}
