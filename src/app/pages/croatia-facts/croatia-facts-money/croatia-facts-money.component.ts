// Core
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';

// App specific
import { LanguagesService } from '../../../shared/languages/languages.service';

// Models
import { Content } from '../../../shared/content-service/content.interface';

@Component({
  selector: 'app-cro-money',
  templateUrl: './croatia-facts-money.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CroatiaFactsMoneyComponent implements OnInit, OnDestroy {

  moneyContent: Content;
  langSubscription: Subscription;
  language: string;

  constructor(private languageService: LanguagesService) {
    this.langSubscription = languageService.subjectSourceAnnounced$.subscribe(
      (value) => {
        if ( this.language !== value) {
          this.language = value;
          this.getContent(this.language);
        }
      }
    );
  }

  getContent(language): void {
    const moneyText: Content[] = [
      {
        header: 'Euro - Official Currency',
        content: '<p>The euro (€) has been the official currency of Croatia since 1 January 2023, when it replaced ' +
          'the Croatian kuna. One euro is divided into 100 cents.</p><p>Kuna banknotes and coins are no longer ' +
          'accepted as payment.</p>',
        language: 'eng'
      },
      {
        header: 'Euro - službena valuta',
        content: '<p>Euro (€) je službena valuta u Hrvatskoj od 1. siječnja 2023., kada je zamijenio hrvatsku kunu. ' +
          'Jedan euro dijeli se na 100 centi.</p><p>Plaćanje kunama više nije moguće.</p>',
        language: 'cro'
      }
    ];
    this.moneyContent = moneyText.find(record => record.language === language);
  }

  ngOnInit(): void {
    this.languageService.getLanguage();
  }

  ngOnDestroy(): void {
    this.langSubscription.unsubscribe();
  }
}
