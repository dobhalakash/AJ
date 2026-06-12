import { Component, HostListener, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { NavigationService, Page } from '../../services/navigation.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  cart = inject(CartService);
  nav = inject(NavigationService);
  scrolled = signal(false);
  mobileOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 60);
  }

  navigate(page: Page) {
    this.nav.navigateTo(page);
    this.mobileOpen.set(false);
  }

  isActive(page: Page) {
    return this.nav.page() === page;
  }

  toggleMobile() {
    this.mobileOpen.update(v => !v);
  }
}
