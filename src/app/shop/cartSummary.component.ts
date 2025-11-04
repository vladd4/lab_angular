import { Component } from '@angular/core';
import { Cart } from '../model/cart.model';
import { CurrencyPipe, NgIf } from '@angular/common';

@Component({
  selector: 'cart-summary',
  templateUrl: './cartSummary.component.html',
  imports: [CurrencyPipe, NgIf],
})
export class CartSummaryComponent {
  constructor(public cart: Cart) {}
}
