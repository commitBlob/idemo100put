// Core
import { Component } from '@angular/core';

// Moment
import moment from 'moment';

// Release
import { version } from '../../../environments/version';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  standalone: false,
})
export class FooterComponent {

  currentYear = '';
  version = version;

  constructor() {
    this.currentYear = moment().format('YYYY');
  }
}
