import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  text: string;
  sub: string;
  visible: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toast = signal<ToastMessage>({ text: '', sub: '', visible: false });
  readonly toast = this._toast.asReadonly();

  private timer: any;

  show(text: string, sub = ''): void {
    clearTimeout(this.timer);
    this._toast.set({ text, sub, visible: true });
    this.timer = setTimeout(() => {
      this._toast.update(t => ({ ...t, visible: false }));
    }, 3000);
  }
}
