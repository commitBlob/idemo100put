// Core
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';

// App specific
import { LanguagesService } from '../../../shared/languages/languages.service';

// Models
import { Content } from '../../../shared/content-service/content.interface';

@Component({
  selector: 'app-du-useful',
  templateUrl: './du-facts-useful.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DuFactsUsefulComponent implements OnInit, OnDestroy {

  duFactsUsefulContent: Content[];
  langSubscription: Subscription;
  language: string;

  constructor(private languageService: LanguagesService) {
    this.langSubscription = languageService.subjectSourceAnnounced$.subscribe(
      (value) => {
        if (this.language !== value) {
          this.language = value;
          this.getContent(this.language);
        }
      }
    );
  }

  getContent(language): void {
    const usefulContent: Content[] = [
      {
        header: 'Airport Dubrovnik',
        language: 'eng',
        content: 'https://www.airport-dubrovnik.hr/en'
      },
      {
        header: 'Zračna luka Dubrovnik',
        language: 'cro',
        content: 'https://www.airport-dubrovnik.hr/'
      },
      {
        header: 'Libertas City Bus Timetable',
        language: 'eng',
        content: 'https://www.libertasdubrovnik.hr/city-timetable/'
      },
      {
        header: 'Libertas - gradski vozni red',
        language: 'cro',
        content: 'https://www.libertasdubrovnik.hr/gradski-raspored/'
      },
      {
        header: 'Jadrolinija Dubrovnik',
        language: 'cro',
        content: 'https://www.jadrolinija.hr/o-nama/brodovi/trajekti/trajekti-za-duzobalne-i-medjunarodne-linije/dubrovnik'
      },
      {
        header: 'Jadrolinija Ferry Dubrovnik',
        language: 'eng',
        content: 'https://www.jadrolinija.hr/en/about-us/ships/ferries/ferries-for-coastal-and-international-shipping/dubrovnik'
      },
      {
        header: 'Dubrovnik Summer Festival',
        language: 'eng',
        content: 'https://www.dubrovnik-festival.hr/en/'
      },
      {
        header: 'Dubrovačke ljetne igre',
        language: 'cro',
        content: 'https://www.dubrovnik-festival.hr/'
      },
      {
        header: 'Hrvatska turistička zajednica',
        language: 'cro',
        content: 'https://www.htz.hr/hr-HR'
      },
      {
        header: 'Croatia National Tourist Board',
        language: 'eng',
        content: 'https://www.htz.hr/en-GB'
      },
      {
        header: 'Dubrovačka kartica',
        language: 'cro',
        content: 'http://www.dubrovnikcard.com/language/hr/'
      },
      {
        header: 'Dubrovnik Card',
        language: 'eng',
        content: 'http://www.dubrovnikcard.com/'
      }
    ];
    this.duFactsUsefulContent = usefulContent.filter(records => records.language === language);
  }

  ngOnInit(): void {
    this.languageService.getLanguage();
  }

  ngOnDestroy(): void {
    this.langSubscription.unsubscribe();
  }
}
