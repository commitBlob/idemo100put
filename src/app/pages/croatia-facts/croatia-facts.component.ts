// Core
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';

// App specific
import { LanguagesService } from '../../shared/languages/languages.service';

// Models
import { Content } from '../../shared/content-service/content.interface';

@Component({
  selector: 'app-cro-facts',
  templateUrl: './croatia-facts.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CroatiaFactsComponent implements OnInit, OnDestroy {

  croatiaFactsContent: Content;
  langSubscription: Subscription;
  language: string;

  constructor(
    private languageService: LanguagesService
  ) {
    this.langSubscription = languageService.subjectSourceAnnounced$.subscribe(
      (value) => {
        if ( this.language !== value) {
          this.language = value;
          this.getContent(this.language);
        }
      }
    );
  }

  public ngOnInit(): void {
    this.languageService.getLanguage();
  }

  public getContent(language): void {
    const croFactsText: Content[] = [
      {
        header: 'Croatia Facts',
        language: 'eng',
        content: 'Before you join the ever-growing group of people who already visited Croatia and fell in love with its culture, ' +
          'food, coastline, and people; you might find it handy to familiarize yourself with a couple of useful facts about Croatia.'
      },
      {
        header: 'O Hrvatskoj',
        language: 'cro',
        content: 'Prije nego što se pridružite sve većem broju posjetitelja koji su zavoljeli hrvatsku kulturu, hranu, ' +
          'obalu i ljude, dobro je znati nekoliko korisnih činjenica o Hrvatskoj.'
      }
    ];
    this.croatiaFactsContent = croFactsText.find(pageContent => pageContent.language === language);
  }

  public ngOnDestroy(): void {
    this.langSubscription.unsubscribe();
  }
}
