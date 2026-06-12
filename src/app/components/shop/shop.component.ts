import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { NavigationService } from '../../services/navigation.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, FooterComponent],
  templateUrl: './shop.component.html',
})
export class ShopComponent {
  ps = inject(ProductService);
  cart = inject(CartService);
  toast = inject(ToastService);
  nav = inject(NavigationService);

  activeCategory = signal('all');
  sortValue = signal('');
  quickViewProduct = signal<Product | null>(null);

  categories = ['all', 'cricket', 'protective', 'football', 'fitness', 'accessories'];

  filteredProducts = computed(() => {
    let list = this.activeCategory() === 'all'
      ? [...this.ps.products]
      : this.ps.products.filter(p => p.cat === this.activeCategory());

    const sort = this.sortValue();
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'newest') list.sort((a, b) => b.id - a.id);
    return list;
  });

  setCategory(cat: string) { this.activeCategory.set(cat); }

  addToCart(p: Product) {
    this.cart.add(p);
    this.toast.show('🏏 Added to Cart!', p.name + ' — Champion gear secured.');
  }

  openQuickView(p: Product) { this.quickViewProduct.set(p); }
  closeQuickView(e: MouseEvent) {
    if ((e.target as HTMLElement).id === 'quickViewModal') this.quickViewProduct.set(null);
  }

  wishlist(p: Product) {
    this.toast.show('❤️ Wishlisted!', p.name + ' added to your wishlist.');
  }

  get qv() { return this.quickViewProduct(); }

  getDiscount(p: Product) { return this.ps.getDiscount(p); }
  getStars(r: number) { return this.ps.getStars(r); }
}
