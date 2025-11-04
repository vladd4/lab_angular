import { Component } from '@angular/core';
import { Product } from '../model/product.model';
import { ProductRepository } from '../model/product.repository';
import { CurrencyPipe, NgFor } from '@angular/common';
import { CounterDirective } from './counter.directive';
import { Cart } from '../model/cart.model';
import { CartSummaryComponent } from './cartSummary.component';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'shop',
  imports: [CurrencyPipe, NgFor, CounterDirective, CartSummaryComponent, RouterLink],
  templateUrl: './shop.component.html',
})
export class ShopComponent {
  selectedCategory: string | undefined;
  productsPerPage = 4;
  selectedPage = 1;
  constructor(private repository: ProductRepository, private cart: Cart, private router: Router) {}
  get products(): Product[] {
    let pageIndex = (this.selectedPage - 1) * this.productsPerPage;
    return this.repository
      .getProducts(this.selectedCategory)
      .slice(pageIndex, pageIndex + this.productsPerPage);
  }

  addProductToCart(product: Product) {
    this.cart.addLine(product);
    this.router.navigateByUrl('/cart');
  }

  get categories(): string[] {
    return this.repository.getCategories();
  }
  changeCategory(newCategory?: string) {
    this.selectedCategory = newCategory;
  }
  changePage(newPage: number) {
    this.selectedPage = newPage;
  }
  changePageSize(newSize: number) {
    this.productsPerPage = Number(newSize);
    this.changePage(1);
  }
  get pageNumbers(): number[] {
    return Array(
      Math.ceil(this.repository.getProducts(this.selectedCategory).length / this.productsPerPage)
    )
      .fill(0)
      .map((x, i) => i + 1);
  }
  get pageCount(): number {
    return Math.ceil(
      this.repository.getProducts(this.selectedCategory).length / this.productsPerPage
    );
  }
}
