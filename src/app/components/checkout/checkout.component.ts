import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { Cart } from '../../models/cart.model';
import { DeliveryAddress, PaymentMethod, CreateOrderRequest, OrderItem } from '../../models/order.model';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OrderSummaryComponent } from '../order-summary/order-summary.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, OrderSummaryComponent, MatProgressSpinnerModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cart: Cart = { items: [], totalItems: 0, totalAmount: 0 };
  loading = false;
  selectedPaymentMethod: PaymentMethod = PaymentMethod.CASH_ON_DELIVERY;
  PaymentMethod = PaymentMethod;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadCart();
  }

  initForm(): void {
    this.checkoutForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      paymentMethod: [PaymentMethod.CASH_ON_DELIVERY, [Validators.required]],
      upiId: [''],
      cardNumber: [''],
      cardExpiry: [''],
      cardCvv: ['']
    });

    this.checkoutForm.get('paymentMethod')?.valueChanges.subscribe((method) => {
      this.selectedPaymentMethod = method;
      this.updatePaymentValidators(method);
    });
  }

  updatePaymentValidators(method: PaymentMethod): void {
    const upiIdControl = this.checkoutForm.get('upiId');
    const cardNumberControl = this.checkoutForm.get('cardNumber');
    const cardExpiryControl = this.checkoutForm.get('cardExpiry');
    const cardCvvControl = this.checkoutForm.get('cardCvv');

    upiIdControl?.clearValidators();
    cardNumberControl?.clearValidators();
    cardExpiryControl?.clearValidators();
    cardCvvControl?.clearValidators();

    if (method === PaymentMethod.UPI) {
      upiIdControl?.setValidators([Validators.required, Validators.email]);
    } else if (method === PaymentMethod.CARD) {
      cardNumberControl?.setValidators([Validators.required, Validators.pattern('^[0-9]{16}$')]);
      cardExpiryControl?.setValidators([Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\\/([0-9]{2})$')]);
      cardCvvControl?.setValidators([Validators.required, Validators.pattern('^[0-9]{3,4}$')]);
    }

    upiIdControl?.updateValueAndValidity();
    cardNumberControl?.updateValueAndValidity();
    cardExpiryControl?.updateValueAndValidity();
    cardCvvControl?.updateValueAndValidity();
  }

  loadCart(): void {
    this.cartService.getCart().subscribe(cart => {
      this.cart = cart;
    });
  }

  onSubmit(): void {
    if (this.checkoutForm.invalid || this.cart.items.length === 0) {
      this.markFormGroupTouched(this.checkoutForm);
      return;
    }

    this.loading = true;

    const orderItems: OrderItem[] = this.cart.items.map(item => ({
      productId: item.productId,
      productName: item.product.name,
      productImage: item.product.image,
      quantity: item.quantity,
      price: item.product.price,
      subtotal: item.price
    }));

    const deliveryAddress: DeliveryAddress = {
      name: this.checkoutForm.value.name,
      phone: this.checkoutForm.value.phone,
      address: this.checkoutForm.value.address,
      city: this.checkoutForm.value.city,
      state: this.checkoutForm.value.state,
      pincode: this.checkoutForm.value.pincode
    };

    const paymentDetails = {
      method: this.checkoutForm.value.paymentMethod,
      upiId: this.checkoutForm.value.upiId,
      cardNumber: this.checkoutForm.value.cardNumber,
      cardExpiry: this.checkoutForm.value.cardExpiry,
      cardCvv: this.checkoutForm.value.cardCvv
    };

    const orderRequest: CreateOrderRequest = {
      items: orderItems,
      deliveryAddress,
      paymentDetails
    };

    this.orderService.createOrder(orderRequest).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.order) {
          this.cartService.clearCart();
          this.snackBar.open('Order placed successfully!', 'Close', { duration: 3000 });
          this.router.navigate(['/order-confirmation', response.order.id]);
        } else {
          this.snackBar.open(response.message || 'Failed to place order', 'Close', { duration: 3000 });
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Error placing order:', error);
        this.snackBar.open('Error placing order. Please try again.', 'Close', { duration: 3000 });
      }
    });
  }

  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  getErrorMessage(controlName: string): string {
    const control = this.checkoutForm.get(controlName);
    if (control?.errors) {
      if (control.errors['required']) {
        return 'This field is required';
      }
      if (control.errors['minlength']) {
        return `Minimum length is ${control.errors['minlength'].requiredLength}`;
      }
      if (control.errors['pattern']) {
        if (controlName === 'phone') {
          return 'Please enter a valid 10-digit phone number';
        }
        if (controlName === 'pincode') {
          return 'Please enter a valid 6-digit pincode';
        }
        if (controlName === 'upiId') {
          return 'Please enter a valid UPI ID';
        }
        if (controlName === 'cardNumber') {
          return 'Please enter a valid 16-digit card number';
        }
        if (controlName === 'cardExpiry') {
          return 'Please enter valid expiry (MM/YY)';
        }
        if (controlName === 'cardCvv') {
          return 'Please enter a valid CVV';
        }
        return 'Invalid format';
      }
    }
    return '';
  }
}
