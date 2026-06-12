import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../services/toast.service';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, FooterComponent],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  toast = inject(ToastService);
  submitted = signal(false);
  submitterName = signal('');

  form = {
    fname: '', lname: '', email: '', phone: '', subject: '', message: ''
  };

  submit() {
    if (!this.form.fname || !this.form.email || !this.form.subject || !this.form.message) {
      this.toast.show('⚠️ Missing Fields', 'Please fill all required fields.');
      return;
    }
    const { fname, lname, email, phone, subject, message } = this.form;
    const waMsg = `Hi AJ Sports!\n\nName: ${fname} ${lname}\nEmail: ${email}\nPhone: ${phone}\nInquiry: ${subject}\n\nMessage:\n${message}`;
    this.submitterName.set(fname);
    this.submitted.set(true);
    this.toast.show('✅ Message Sent!', "We'll respond within 24 hours.");
    // Store waMsg for the WhatsApp link
    this._waMsg = encodeURIComponent(waMsg);
  }

  _waMsg = '';

  openMaps() {
    window.open('https://maps.google.com/?q=Sitaburdi+Nagpur+Maharashtra', '_blank');
  }
}
