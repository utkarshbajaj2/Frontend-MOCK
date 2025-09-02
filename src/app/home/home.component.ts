import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  category: string;
  name: string;
  description: string;
  price: number; // In INR
  imgUrl: string;
  quantity: number; // Always initialized
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  categories = [
    'Electronics',
    'Fashion',
    'Home',
    'Beauty',
    'Sports'
  ];

allProducts: Product[] = [
  { id: 1, category: 'Electronics', name: 'Smartphone XYZ', description: 'Latest Android phone', price: 24999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 2, category: 'Electronics', name: 'Laptop ABC', description: 'High performance laptop', price: 54999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 3, category: 'Electronics', name: 'Wireless Earbuds', description: 'Noise-cancelling earbuds', price: 3999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 4, category: 'Fashion', name: 'Men\'s Jacket', description: 'Warm and stylish', price: 2999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 5, category: 'Fashion', name: 'Women\'s Dress', description: 'Elegant evening dress', price: 3999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 6, category: 'Fashion', name: 'Kids\' T-shirt', description: 'Colorful and comfy', price: 799, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 7, category: 'Home', name: 'Wooden Chair', description: 'Classic dining chair', price: 2500, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 8, category: 'Home', name: 'Wall Art', description: 'Decorative painting', price: 1200, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 9, category: 'Home', name: 'Kitchen Set', description: 'Cookware essentials', price: 3500, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 10, category: 'Beauty', name: 'Facial Cleanser', description: 'Gentle skincare', price: 850, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 11, category: 'Beauty', name: 'Lipstick', description: 'Long-lasting color', price: 1200, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 12, category: 'Beauty', name: 'Hair Serum', description: 'Smooth & shiny hair', price: 1500, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 13, category: 'Sports', name: 'Yoga Mat', description: 'Non-slip and cushioned', price: 1200, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 14, category: 'Sports', name: 'Running Shoes', description: 'Lightweight & durable', price: 4999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 15, category: 'Sports', name: 'Protein Powder', description: 'Muscle building supplement', price: 2999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 16, category: 'Electronics', name: 'Smartwatch Pro', description: 'Fitness tracking & notifications', price: 9999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 17, category: 'Fashion', name: 'Women\'s Handbag', description: 'Leather designer handbag', price: 4999, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 18, category: 'Home', name: 'LED Floor Lamp', description: 'Modern adjustable lighting', price: 3500, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 19, category: 'Beauty', name: 'Perfume', description: 'Long lasting fragrance', price: 2200, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
  { id: 20, category: 'Sports', name: 'Cycling Helmet', description: 'Safety first, lightweight', price: 1800, imgUrl: 'assets/ecommerce-products-icon-vector.jpg', quantity: 0 },
];


  groupedProducts: { [key: string]: Product[] } = {};

  cart: { [productId: number]: Product & { quantity: number } } = {};

  ngOnInit() {
    this.groupedProducts = this.categories.reduce((acc, category) => {
      acc[category] = this.allProducts.filter(p => p.category === category);
      return acc;
    }, {} as { [key: string]: Product[] });
  }

  addToCart(product: Product) {
    if (!product.quantity || product.quantity < 1) {
      alert('Please select quantity at least 1.');
      return;
    }

    if (this.cart[product.id]) {
      this.cart[product.id].quantity += product.quantity;
    } else {
      this.cart[product.id] = { ...product, quantity: product.quantity };
    }

    alert(`${product.name} (${product.quantity}) added to cart!`);

    product.quantity = 0;
  }

  getCartSize(): number {
    return Object.keys(this.cart).length;
  }

  getCartTotal(): number {
    return Object.values(this.cart).reduce((acc, p) => acc + p.price * p.quantity, 0);
  }

  goToCheckout() {
    alert('Redirecting to checkout...');
    // Add routing here as needed
  }

  
}
