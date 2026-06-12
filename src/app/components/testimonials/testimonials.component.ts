import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
})
export class TestimonialsComponent {
  ps = inject(ProductService);
  get testimonials() { return this.ps.testimonials; }
  stars(n: number) { return '★'.repeat(n); }
}
