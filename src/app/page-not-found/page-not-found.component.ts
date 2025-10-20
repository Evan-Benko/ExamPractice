import { Component } from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-page-not-found',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.css'
})
export class PageNotFoundComponent {
  bobExcited = false;
  onPizzaGrab() {
    this.bobExcited = true;
    setTimeout(() => this.bobExcited = false, 600);
  }

  onPizzaDrop() {
    this.bobExcited = false;
  }
}
