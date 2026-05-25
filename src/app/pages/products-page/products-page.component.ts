import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/cart.model';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent, MatProgressSpinnerModule, MatSnackBarModule],
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.scss']
})
export class ProductsPageComponent implements OnInit {
  products: Product[] = [];
  loading = false;

  constructor(private cartService: CartService, private snackBar: MatSnackBar) {
    this.loadMockProducts();
  }

  ngOnInit(): void {}

  loadMockProducts(): void {
    this.products = [
      {
        id: '1',
        name: 'Farmhouse Pizza',
        price: 299,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        description: 'Loaded with fresh paneer, capsicum, onion, and mozzarella cheese.',
        category: 'Pizza',
        stock: 50
      },
      {
        id: '2',
        name: 'Paneer Pizza',
        price: 349,
        image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80',
        description: 'Soft paneer chunks with tangy tomato sauce and Indian spices.',
        category: 'Pizza',
        stock: 40
      },
      {
        id: '3',
        name: 'Cheese Burst Pizza',
        price: 399,
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
        description: 'Extra gooey cheese inside, topped with oregano and chilli flakes.',
        category: 'Pizza',
        stock: 35
      },
      {
  id: '4',
  name: 'Masala Garlic Bread',
  price: 149,
  image: 'https://images.unsplash.com/photo-1579631542720-3a87824fff86?auto=format&fit=crop&w=800&q=80',
  description: 'Crispy baked bread with butter, garlic, and Indian masala seasoning.',
  category: 'Bread',
  stock: 60
},
      {
        id: '5',
        name: 'Mango Milkshake',
        price: 99,
        image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=800&q=80',
        description: 'Refreshing mango shake made with ripe Alphonso mangoes and creamy milk.',
        category: 'Cold Drinks',
        stock: 100
      },
      {
        id: '6',
        name: 'Margherita Pizza',
        price: 249,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
        description: 'Classic margherita with fresh tomato, basil and melted mozzarella.',
        category: 'Pizza',
        stock: 50
      },
      {
        id: '7',
        name: 'Garlic Bread',
        price: 129,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
        description: 'Buttery garlic bread sprinkled with herbs and parmesan.',
        category: 'Bread',
        stock: 70
      }
    ];
  }

  addToCart(product: Product): void {
    this.loading = true;
    this.cartService.addToCart(product, 1).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open(`${product.name} added to cart`, 'OK', { duration: 2500 });
      },
      error: (error) => {
        console.error('Error adding to cart:', error);
        this.loading = false;
        this.snackBar.open('Error adding to cart', 'OK', { duration: 2500 });
      }
    });
  }
}