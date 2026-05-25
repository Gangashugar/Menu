import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckoutComponent } from '../../components/checkout/checkout.component';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, CheckoutComponent, NavbarComponent, FooterComponent],
  templateUrl: './checkout-page.component.html',
  styleUrls: ['./checkout-page.component.scss']
})
export class CheckoutPageComponent {}
