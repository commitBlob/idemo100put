// Core
import { Component, ChangeDetectionStrategy } from '@angular/core';

// App specific
import { apartments } from '../apartments/apartments';

@Component({
  selector: 'app-tabs-nav',
  templateUrl: './tabs_navigation.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class TabsNavigationComponent {
  apartments = apartments;
}
