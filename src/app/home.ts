import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div style="text-align:center; margin-top:50px;">
      <h1>Welcome to the Angular + WASM Demo</h1>
      <p>Select "Image Filter" from the navigation to try out WASM-powered filters.</p>
    </div>
  `
})
export class HomeComponent {
  protected readonly title = signal('Home Page');
}
