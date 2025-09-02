import { Component, OnInit } from '@angular/core';
import { PaymentService } from '../services/payment.service';
import { loadStripe, Stripe, StripeCardElement } from '@stripe/stripe-js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  stripe: Stripe | null = null;
  card: StripeCardElement | null = null;
  cardErrors: string | null = null;
  isProcessing = false;

  constructor(private paymentService: PaymentService, private router: Router) {}

  async ngOnInit() {
    // Initialize Stripe
    this.stripe = await loadStripe('pk_test_51NiZKsLtTFoBOb8wFWpjprx5p0Wa26RUc0qGXK5HKZNSUrdPzIDPQSQadSoQkdQ8CgED8arZIAuygiiRmTiWeJ0q00PF5pum1G');

    if (this.stripe) {
      const elements = this.stripe.elements();
      this.card = elements.create('card');

      this.card.mount('#card-element');

      // Handle real-time validation errors from the card Element.
      this.card.on('change', (event) => {
        this.cardErrors = event.error ? event.error.message : null;
      });
    }
  }

  async onSubmit() {
    this.cardErrors = null;

    if (!this.stripe || !this.card) {
      this.cardErrors = 'Stripe has not loaded yet. Please try again later.';
      return;
    }

    this.isProcessing = true;

    const { paymentMethod, error } = await this.stripe.createPaymentMethod({
      type: 'card',
      card: this.card,
    });

    if (error) {
      this.cardErrors = error.message || 'Payment method creation failed.';
      this.isProcessing = false;
    } else if (paymentMethod) {
      const userId = localStorage.getItem('user_id');
      const access_token = localStorage.getItem('access_token');

      if (userId && access_token) {
        this.paymentService.checkout(userId, access_token, paymentMethod.id).subscribe(
          (response) => {
            alert('Payment successful!');
            this.router.navigate(['/order']);
            this.isProcessing = false;
          },
          (err) => {
            this.cardErrors = 'Payment processing failed. Please try again.';
            console.error(err);
            this.isProcessing = false;
          }
        );
      } else {
        this.cardErrors = 'User authentication missing. Please login again.';
        this.isProcessing = false;
      }
    }
  }
}
