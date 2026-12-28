// Core
import { Component, HostBinding, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { fromEvent } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

// App specific
import { ResponsiveService } from './shared/responsive-service/responsive.service';
import { GlobalNavigation } from './shared/navigation/navigation-list';

// Fixes target warning on Eventtarget
interface WindowEvent extends EventTarget {
  target: any;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent implements OnInit {
  @HostBinding('class.menu_open') public menuOpen = false;
  @HostBinding('class.is-active') public hamburgerOpen = false;
  navigationList: any;

  constructor(private responsiveService: ResponsiveService) {
    fromEvent<WindowEvent>(window, 'resize')
      .pipe(debounceTime(500))
      .subscribe((event) => {
        this.responsiveService.set();
      });
  }

  ngOnInit() {
    this.getNavigation();
    this.responsiveService.set();
  }

  getNavigation() {
    this.navigationList = GlobalNavigation;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    this.hamburgerOpen = !this.hamburgerOpen;
  }
}
