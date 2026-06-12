import { Injectable, signal, computed } from '@angular/core';
import { Product, CartItem } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<CartItem[]>([]);
  private _open = signal(false);

  readonly items = this._items.asReadonly();
  readonly isOpen = this._open.asReadonly();

  readonly totalQty = computed(() => this._items().reduce((s, i) => s + i.qty, 0));
  readonly totalPrice = computed(() => this._items().reduce((s, i) => s + i.price * i.qty, 0));

  add(product: Product): void {
    this._items.update(items => {
      const existing = items.find(x => x.id === product.id);
      if (existing) {
        return items.map(x => x.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      }
      return [...items, { ...product, qty: 1 }];
    });
  }

  remove(id: number): void {
    this._items.update(items => items.filter(x => x.id !== id));
  }

  toggle(): void {
    this._open.update(v => !v);
  }

  close(): void {
    this._open.set(false);
  }

  formatPrice(price: number): string {
    return '₹' + price.toLocaleString('en-IN');
  }

  checkout(): void {
    const items = this._items();
    if (items.length === 0) return;
    const total = this.totalPrice();
    const msg = `Hi AJ Sports! I'd like to order:\n`
      + items.map(i => `• ${i.name} ×${i.qty} = ₹${(i.price * i.qty).toLocaleString('en-IN')}`).join('\n')
      + `\n\nTotal: ₹${total.toLocaleString('en-IN')}`;
    window.open('https://wa.me/919876543210?text=' + encodeURIComponent(msg), '_blank');
  }
}
