import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-featured-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './featured-carousel.component.html',
})
export class FeaturedCarouselComponent {
  ps = inject(ProductService);
  cart = inject(CartService);
  toast = inject(ToastService);
  offset = signal(0);
  cardWidth = 324;

  get products() { return this.ps.featuredProducts; }

  slide(dir: number) {
    const max = (this.products.length - 3) * this.cardWidth;
    this.offset.update(v => Math.max(0, Math.min(max, v + dir * this.cardWidth)));
  }

  addToCart(p: Product) {
    this.cart.add(p);
    this.toast.show('🏏 Added to Cart!', p.name + ' — Champion gear secured.');
  }
}
