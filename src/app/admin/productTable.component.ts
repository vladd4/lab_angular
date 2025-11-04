import {
  Component,
  DoCheck,
  IterableDiffer,
  IterableDiffers,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Product } from '../model/product.model';
import { ProductRepository } from '../model/product.repository';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { materialFeatures } from './material-features';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  templateUrl: 'productTable.component.html',
  imports: [RouterLink, CurrencyPipe, materialFeatures],
})
export class ProductTableComponent implements OnInit, DoCheck {
  colsAndRows: string[] = ['id', 'name', 'category', 'price', 'buttons'];
  dataSource!: MatTableDataSource<Product>;
  differ!: IterableDiffer<Product>;

  @ViewChild(MatPaginator)
  paginator?: MatPaginator;

  constructor(private repository: ProductRepository, private differs: IterableDiffers) {}

  ngOnInit() {
    this.dataSource = new MatTableDataSource(this.repository.getProducts());
    this.differ = this.differs.find(this.repository.getProducts()).create();
  }

  ngDoCheck() {
    const changes = this.differ?.diff(this.repository.getProducts());
    if (changes) {
      this.dataSource.data = this.repository.getProducts();
    }
  }
  ngAfterViewInit() {
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }
  deleteProduct(id: number) {
    this.repository.deleteProduct(id);
  }
}
