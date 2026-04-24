/*import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-first-angular-app');
} */
 
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  // --- Your Info ---
  name = 'Nazran Arfan';
  email = 'nazran.code@gmail.com';
  year = new Date().getFullYear();
  copyLabel = '📋 Copy Email';

  // --- Coming Soon Skills ---
  comingSoonSkills = [
    { name: 'CSS', icon: '🎨' },
    { name: 'JavaScript', icon: '⚡' }
  ];

  // --- Button: Scroll to contact section ---
  scrollToContact(): void {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  // --- Button: Open email client ---
  sendEmail(): void {
    window.location.href = `mailto:${this.email}`;
  }

  // --- Button: Copy email to clipboard ---
  copyEmail(): void {
    navigator.clipboard.writeText(this.email).then(() => {
      this.copyLabel = '✅ Copied!';
      setTimeout(() => (this.copyLabel = '📋 Copy Email'), 2000);
    });
  }
}
