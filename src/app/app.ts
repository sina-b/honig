import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  @ViewChild(NavbarComponent) navbar!: NavbarComponent;

  constructor(private renderer: Renderer2, private router: Router, private element: ElementRef) {}

  ngOnInit() {
    const navbar: HTMLElement = this.element.nativeElement.children[0].children[0];
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => {
      if (window.outerWidth > 2000) {
        window.document.children[0].scrollTop = 0;
      } else {
        (window.document.activeElement as HTMLElement).scrollTop = 0;
      }
      this.navbar.sidebarClose();
    });
    this.renderer.listen('window', 'scroll', () => {
      const number = window.scrollY;
      if (number > 150 || window.pageYOffset > 150) {
        navbar.classList.remove('navbar-transparent');
      } else {
        navbar.classList.add('navbar-transparent');
      }
    });
  }
}
