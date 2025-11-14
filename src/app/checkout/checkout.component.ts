import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from '../layouts/header/header.component';
import { FooterComponent } from '../layouts/footer/footer.component';
import { ButtonComponent } from '../shared/button/button.component';
import { CartService } from '../services/cart/cart.service';
import { Product } from '../models/product.model';
import { DeliveryMethod, Order, mapProductToOrderItem } from '../models/order.model';
import { OrderService } from '../services/order/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    HeaderComponent,
    FooterComponent,
    ButtonComponent
  ],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cartItems: Product[] = [];
  selectedDelivery!: DeliveryMethod;

  readonly deliveryOptions: DeliveryMethod[] = [
    {
      id: 'standard',
      label: 'Standard Delivery',
      description: '3 to 5 business days',
      cost: 0,
      eta: '3-5 days'
    },
    {
      id: 'express',
      label: 'Express Delivery',
      description: 'Within 48 hours',
      cost: 12,
      eta: '1-2 days'
    },
    {
      id: 'pickup',
      label: 'Click & Collect',
      description: 'Free pickup at partner store',
      cost: 0,
      eta: 'Available within 24 hours'
    }
  ];

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();

    if (!this.cartItems.length) {
      this.router.navigate(['/cart']);
      return;
    }

    this.selectedDelivery = this.deliveryOptions[0];

    this.checkoutForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      addressLine1: ['', Validators.required],
      addressLine2: [''],
      city: ['', Validators.required],
      country: ['Tunisie', Validators.required],
      postalCode: ['', Validators.required],
      deliveryMethod: [this.selectedDelivery.id, Validators.required],
      paymentMethod: ['card', Validators.required],
      cardholderName: ['', Validators.required],
      cardNumber: [
        '',
        [Validators.required, Validators.pattern(/^\d{16}$/)]
      ],
      expiry: ['', Validators.required],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]]
    });

    this.checkoutForm.get('deliveryMethod')?.valueChanges.subscribe((value) => {
      const selected = this.deliveryOptions.find((option) => option.id === value);
      if (selected) {
        this.selectedDelivery = selected;
      }
    });

    this.checkoutForm.get('paymentMethod')?.valueChanges.subscribe((value) => {
      this.toggleCardValidators(value);
    });
  }

  toggleCardValidators(paymentMethod: string): void {
    const validatorsMap: Record<string, ValidatorFn[]> = {
      cardholderName: [Validators.required],
      cardNumber: [Validators.required, Validators.pattern(/^\d{16}$/)],
      expiry: [Validators.required],
      cvv: [Validators.required, Validators.pattern(/^\d{3}$/)]
    };

    Object.keys(validatorsMap).forEach((key) => {
      const control = this.checkoutForm.get(key);
      if (!control) {
        return;
      }
      if (paymentMethod === 'card') {
        control.setValidators(validatorsMap[key]);
      } else {
        control.clearValidators();
      }
      control.updateValueAndValidity({ emitEvent: false });
    });
  }

  get subtotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );
  }

  get shippingCost(): number {
    return this.selectedDelivery?.cost ?? 0;
  }

  get total(): number {
    return this.subtotal + this.shippingCost;
  }

  submitOrder(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const formValue = this.checkoutForm.value;
    const sanitizedCardNumber =
      typeof formValue.cardNumber === 'string'
        ? formValue.cardNumber.replace(/\s+/g, '')
        : '';
    const isCardPayment = formValue.paymentMethod === 'card';

    const order: Order = {
      id: `CMD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      items: this.cartItems.map(mapProductToOrderItem),
      shippingAddress: {
        fullName: formValue.fullName,
        email: formValue.email,
        phone: formValue.phone,
        addressLine1: formValue.addressLine1,
        addressLine2: formValue.addressLine2 || '',
        city: formValue.city,
        country: formValue.country,
        postalCode: formValue.postalCode
      },
      delivery: this.selectedDelivery,
      payment: {
        method: formValue.paymentMethod,
        cardholderName: isCardPayment ? formValue.cardholderName : undefined,
        cardNumberLast4:
          isCardPayment && sanitizedCardNumber
            ? sanitizedCardNumber.slice(-4)
            : undefined,
        expiry: isCardPayment ? formValue.expiry : undefined
      },
      summary: {
        subtotal: this.subtotal,
        shipping: this.shippingCost,
        total: this.total
      }
    };

    this.orderService.recordOrder(order);
    this.cartService.clearCart();
    this.router.navigate(['/order-confirmation']);
  }
}

