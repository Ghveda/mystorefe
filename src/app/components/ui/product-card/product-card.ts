import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { Product } from '../../../data/products';

@Component({
  imports: [CurrencyPipe, NzModalModule],
  selector: 'app-product-card',
  host: { class: 'block' },
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  @Input({ required: true }) product!: Product;

  isDetailsVisible = false;

  openDetails(): void {
    this.isDetailsVisible = true;
  }

  closeDetails(): void {
    this.isDetailsVisible = false;
  }
}
