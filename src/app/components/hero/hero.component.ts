import { Component, inject } from '@angular/core';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  nav = inject(NavigationService);

  scrollToBrand() {
    document.getElementById('brand-section')?.scrollIntoView({ behavior: 'smooth' });
  }
}
