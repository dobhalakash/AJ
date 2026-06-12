import { Component, inject } from '@angular/core';
import { NavigationService, Page } from '../../services/navigation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  nav = inject(NavigationService);
  navigate(p: Page) { this.nav.navigateTo(p); }
}
