// Core
import { Component, ChangeDetectionStrategy } from '@angular/core';


// Release
import { version } from '../../../environments/version';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class FooterComponent {

  currentYear = '';
  version = version;

  constructor() {
    this.currentYear = new Date().getFullYear().toString();
  }
}
