// Core
import { Directive, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

// App specific
import { getLabel } from '../labels/labels.data';
import { LanguagesService } from '../languages/languages.service';

declare const google: any;

/**
 * Loads Google Charts and redraws the chart on window resize and language change.
 */
@Directive()
export abstract class LocalisedChartDirective implements OnInit, OnDestroy {
  private ready = false;
  private langSubscription: Subscription;

  constructor(private languagesService: LanguagesService) {
  }

  ngOnInit() {
    this.langSubscription = this.languagesService.subjectSourceAnnounced$.subscribe(() => this.redraw());
    google.charts.load('current', {'packages': ['corechart']});
    google.charts.setOnLoadCallback(() => {
      this.ready = true;
      this.redraw();
    });
  }

  ngOnDestroy() {
    this.ready = false;
    this.langSubscription.unsubscribe();
  }

  @HostListener('window:resize')
  redraw() {
    if (this.ready) {
      this.drawChart();
    }
  }

  protected label(key: string): string {
    return getLabel(key, this.languagesService.languageSelected);
  }

  protected abstract drawChart(): void;
}
