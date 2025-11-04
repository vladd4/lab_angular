import { Component } from '@angular/core';
import { Cart } from '../model/cart.model';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  templateUrl: 'cartDetail.component.html',
  imports: [NgIf, CurrencyPipe, NgFor, RouterLink],
})
export class CartDetailComponent {
  constructor(public cart: Cart) {}
}
