import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [RouterTestingModule],
    declarations: [AppComponent],
    schemas: [NO_ERRORS_SCHEMA]
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders a skip link before the navigation and a focusable <main> landmark', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    const first = root.firstElementChild as HTMLAnchorElement;
    expect(first.classList).toContain('if-skip-link');
    expect(first.textContent).toContain('Skip to main content');

    const main = root.querySelector('main#main-content') as HTMLElement;
    expect(main).toBeTruthy();
    expect(main.getAttribute('tabindex')).toBe('-1');
    expect(main.querySelector('router-outlet')).toBeTruthy();
  });

  it('skip link focuses <main> without changing the route', () => {
    const fixture = TestBed.createComponent(AppComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const link = root.querySelector('.if-skip-link') as HTMLAnchorElement;
    const event = new MouseEvent('click', { cancelable: true, bubbles: true });

    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBeTrue();
    expect(document.activeElement).toBe(root.querySelector('main'));
    fixture.nativeElement.remove();
  });
});
