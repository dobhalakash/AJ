import { Injectable, signal } from '@angular/core';

export type Page = 'home' | 'shop' | 'contact';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private _page = signal<Page>('home');
  readonly page = this._page.asReadonly();

  navigateTo(page: Page): void {
    this._page.set(page);
    window.scrollTo(0, 0);
  }
}
