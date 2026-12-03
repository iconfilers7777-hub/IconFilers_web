import { Component, ElementRef, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isCollapsed = true;
  isScrolled = false;
  servicesOpen = false;
  /** Prevents the desktop hover-menu from staying open right after a selection. */
  hoverSuppressed = false;

  constructor(private router: Router, private host: ElementRef<HTMLElement>) {}

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
    document.body.classList.toggle('mobile-nav-open', !this.isCollapsed);

    if (this.isCollapsed) {
      this.servicesOpen = false;
    }
  }

  gotoAndClose(route: string) {
    this.router.navigate([route]);
    this.isCollapsed = true;
    this.servicesOpen = false;
    document.body.classList.remove('mobile-nav-open');
  }

  /** Same as gotoAndClose, used by the services menu links. */
  selectService(route: string) {
    this.hoverSuppressed = true;
    this.gotoAndClose(route);
  }

  // Navigate to services page + anchor section
  gotoService(sectionId: string) {
    this.router.navigate(
      ['/services-tax'],
      { fragment: sectionId }
    );
    this.isCollapsed = true;
    this.servicesOpen = false;
    document.body.classList.remove('mobile-nav-open');
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // hysteresis so the masthead doesn't flicker as it compacts near the threshold
    const y = window.scrollY;
    this.isScrolled = this.isScrolled ? y > 24 : y > 96;
  }

  /** Escape closes the services menu / mobile menu. */
  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.servicesOpen) {
      this.servicesOpen = false;
    } else if (!this.isCollapsed) {
      this.toggleCollapse();
    }
  }

  /** Clicking anywhere outside the header closes the services menu. */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.servicesOpen && !this.host.nativeElement.contains(event.target as Node)) {
      this.servicesOpen = false;
    }
  }

  /** Reset the mobile menu when resizing up to desktop. */
  @HostListener('window:resize', [])
  onResize() {
    if (window.innerWidth >= 992 && !this.isCollapsed) {
      this.isCollapsed = true;
      this.servicesOpen = false;
      document.body.classList.remove('mobile-nav-open');
    }
  }
}
