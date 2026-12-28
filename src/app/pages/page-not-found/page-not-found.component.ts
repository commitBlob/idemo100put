// Core
import { Component, HostListener, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';

// App specific
import { LanguagesService } from '../../shared/languages/languages.service';

@Component({
  selector: 'app-404',
  templateUrl: './page-not-found.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class PageNotFoundComponent implements OnInit {
  @HostListener('mousemove', ['$event'])
  onMousemove(event: MouseEvent) {
    const moveDiv = document.getElementById('cube');
    const xPos = event.pageX;
    const yPos = event.pageY;
    moveDiv.style.top =   (yPos  * 0.01) + '%';
    moveDiv.style.left = (xPos  * 0.002) + '%';
  }

  constructor(private router: Router, public languagesService: LanguagesService) {
  }

  navigateBack() {
    this.router.navigate(['./']);
  }

  ngOnInit() {
  }
}
