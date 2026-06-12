import { Component, HostListener, inject, OnInit, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from './services/navigation.service';
import { CartService } from './services/cart.service';
import { ToastService } from './services/toast.service';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { FeaturedCarouselComponent } from './components/featured-carousel/featured-carousel.component';
import { BrandStoryComponent } from './components/brand-story/brand-story.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { FooterComponent } from './components/footer/footer.component';
import { ShopComponent } from './components/shop/shop.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    FeaturedCarouselComponent,
    BrandStoryComponent,
    TestimonialsComponent,
    FooterComponent,
    ShopComponent,
    ContactComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent implements AfterViewChecked {
  nav = inject(NavigationService);
  cart = inject(CartService);
  toast = inject(ToastService);

  scrollProgress = 0;

  @HostListener('window:scroll')
  onScroll() {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = docH > 0 ? (scrollY / docH) * 100 : 0;
  }

  ngAfterViewChecked() {
    this.initFadeObserver();
  }

  initFadeObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in:not(.visible)').forEach(el => observer.observe(el));
  }
}
