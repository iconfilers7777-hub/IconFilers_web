import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { IconComponent } from '../../shared/icon/icon.component';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, HttpClientTestingModule, FormsModule, ReactiveFormsModule],
      declarations: [HomeComponent, IconComponent]
    });
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('"Choose how you’d like to file" selector', () => {
    const tabs = () => Array.from(fixture.nativeElement.querySelectorAll('[role="tab"]')) as HTMLButtonElement[];
    const panels = () => Array.from(fixture.nativeElement.querySelectorAll('[role="tabpanel"]')) as HTMLElement[];

    it('shows the first option by default and keeps the other panels hidden', () => {
      expect(tabs().length).toBe(3);
      expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
      expect(panels().map(p => p.hidden)).toEqual([false, true, true]);
    });

    it('switches panel on click', () => {
      tabs()[2].click();
      fixture.detectChanges();
      expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
      expect(tabs()[2].getAttribute('tabindex')).toBe('0');
      expect(tabs()[0].getAttribute('tabindex')).toBe('-1');
      expect(panels().map(p => p.hidden)).toEqual([true, true, false]);
    });

    it('moves with arrow keys and wraps around', () => {
      component.onWayKey(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
      expect(component.activeWay).toBe(2);
      component.onWayKey(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
      expect(component.activeWay).toBe(0);
      component.onWayKey(new KeyboardEvent('keydown', { key: 'End' }));
      expect(component.activeWay).toBe(2);
      component.onWayKey(new KeyboardEvent('keydown', { key: 'Tab' }));
      expect(component.activeWay).toBe(2);
    });

    it('keeps every "Get started" button wired to the contact page', () => {
      const nav = spyOn(component, 'goToContact');
      const buttons = Array.from(fixture.nativeElement.querySelectorAll('.way-panel .btn')) as HTMLButtonElement[];
      expect(buttons.length).toBe(3);
      buttons.forEach(b => b.click());
      expect(nav).toHaveBeenCalled();
    });
  });
});
