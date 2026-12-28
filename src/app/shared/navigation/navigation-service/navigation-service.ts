// Core
import { Injectable } from '@angular/core';

// App specific
import { GlobalNavigation } from '../navigation-list';

@Injectable()
export class NavigationService {

  /* Navigation list is defined in GlobalNavigation, will not use service*/
  getAppNavigation() {
    return GlobalNavigation;
  }
}
