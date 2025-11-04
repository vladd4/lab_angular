import { Component, IterableDiffer, IterableDiffers } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Order } from '../model/order.model';
import { OrderRepository } from '../model/order.repository';
import { materialFeatures } from './material-features';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  templateUrl: 'orderTable.component.html',
  imports: [materialFeatures, FormsModule, NgFor],
})
export class OrderTableComponent {
  colsAndRows: string[] = ['name', 'zip', 'cart_p', 'cart_q', 'buttons'];
  dataSource!: MatTableDataSource<Order>;
  differ: IterableDiffer<Order>;

  nameFilter: string = '';

  constructor(private repository: OrderRepository, differs: IterableDiffers) {
    this.dataSource = new MatTableDataSource(this.repository.getOrders());

    this.differ = differs.find(this.repository.getOrders()).create();

    this.dataSource.filterPredicate = (order, filter: string) => {
      const includeShipped = this.includeShipped;
      const firstLetter = this.nameFilter ? this.nameFilter.toLowerCase() : '';
      const matchesLetter = !firstLetter || order.name!.toLowerCase().startsWith(firstLetter);
      const matchesShipped = !order.shipped || includeShipped;
      return matchesLetter && matchesShipped;
    };

    this.dataSource.filter = 'true';
  }

  get includeShipped(): boolean {
    return this.dataSource.filter == 'true';
  }
  set includeShipped(include: boolean) {
    this.dataSource.filter = include.toString();
  }

  setNameFilter(letter: string) {
    this.nameFilter = letter;
    this.dataSource.filter = this.includeShipped ? 'true' : '';
  }

  toggleShipped(order: Order) {
    order.shipped = !order.shipped;
    this.repository.updateOrder(order);
    this.dataSource.filter = this.includeShipped ? 'true' : '';
  }

  delete(id: number) {
    this.repository.deleteOrder(id);
    this.dataSource.filter = this.includeShipped ? 'true' : '';
  }

  ngDoCheck() {
    const changes = this.differ?.diff(this.repository.getOrders());
    if (changes) {
      this.dataSource.data = this.repository.getOrders();
      this.dataSource.filter = this.includeShipped ? 'true' : '';
    }
  }
}
