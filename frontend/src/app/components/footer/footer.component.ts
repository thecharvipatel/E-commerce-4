import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer style="background: var(--background-dark); color: var(--text-light); padding: 40px 20px; margin-top: 50px; text-align: center;">
      <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 20px;">
        <div style="flex: 1; min-width: 250px;">
          <h3 style="color: var(--secondary-color);">Electro Store</h3>
          <p>Your one-stop shop for everything tech. Premium gadgets, fast delivery.</p>
        </div>
        <div style="flex: 1; min-width: 250px;">
          <h3 style="color: var(--secondary-color);">Customer Service</h3>
          <p>Contact Us</p>
          <p>Returns & Refunds</p>
          <p>Order Tracking</p>
        </div>
      </div>
      <div style="margin-top: 30px; border-top: 1px solid #636e72; padding-top: 20px; font-size: 0.9rem;">
        &copy; 2026 Electro Store. All rights reserved.
      </div>
    </footer>
  `
})
export class FooterComponent {}
