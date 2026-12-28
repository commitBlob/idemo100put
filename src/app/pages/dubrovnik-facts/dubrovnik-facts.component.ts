// Core
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';

// App specific
import { LanguagesService } from '../../shared/languages/languages.service';

// Models
import { Content } from '../../shared/content-service/content.interface';

@Component({
  selector: 'app-du-facts',
  templateUrl: './dubrovnik-facts.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class DubrovnikFactsComponent implements OnInit, OnDestroy {

  dubrovnikFactsContent: Content;
  langSubscription: Subscription;
  language: string;
  mode: any;
  displayColumnChart: boolean = true;
  displayBarChart: boolean = false;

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

  ngOnInit() {
    this.languageService.getLanguage();
  }

  getContent(language) {
    const duText: Content[] = [
      {
        content: '<p>Dubrovnik is most famous for the sunny weather, stunning beaches, and clear sea, but it also has very rich cultural diversity. ' +
          'Old Town, surrounded by 2 kilometres of city walls, is dating from the 7th century, and one can find plenty of museums, monuments, and ' +
          'galleries built in baroque style. The most famous of all them is Rector\'s Palace, which is highly recommended to visit.</p><p>We would ' +
          'also recommend visiting island Lokrum, taking a ride with the cable car to the top of Srd hill, going on a trip to the small town of ' +
          'Cavtat, and many other activities.</p><p>We would also advise you to buy the Dubrovnik Card as it allows access to some of the top attractions. ' +
          'For more information visit <a target="_blank" href="http://www.dubrovnikcard.com/">Dubrovnik Card</a>.</p><p>Come and enjoy our city and ' +
          'its surroundings. We are here to help should you need any assistance during your stay.</p>',
        language: 'eng',
        header: 'Dubrovnik Facts'
      },
      {
        content: '<p>Dragi gosti, u Dubrovniku svakako treba vidjeti Stari Grad. Povijest starog dijela Dubrovnika seže u 7. stoljeće, pa ' +
          'u našem Gradu imamo mnoge znamenitosti, poput najstarije ljekarne u Europi iz 15. stoljeća i jedne od najstarijih sinagoga u Europi. ' +
          'Dubrovnik obiluje i prekrasnim muzejima, od kojih je najpoznatiji Knežev dvor. U staroj gradskoj jezgri nalaze se i Pomorski ' +
          'muzej, jer Dubrovnik ima veliku pomorsku tradiciju, zatim muzej Rupe, Prirodoslovni muzej, galerije...</p><p>Obavezno treba ' +
          'vidjeti glavnu ulicu Stradun, gradske zidine, otok Lokrum i žičaru. Ovisno o duljini boravka, svakako odvojite vrijeme za otok ' +
          'Korčulu, gdje možete uživati u vinskim cestama i vidjeti kuću Marka Pola. Možete otići i na izlet na Elafitske otoke ili u Nacionalni ' +
          'park Mljet, jer u okolici Dubrovnika ima mnogo prekrasnih otoka. Posjetite i prekrasan gradić Cavtat, udaljen svega 18 km od ' +
          'Dubrovnika.</p><p>Prilikom dolaska preporučit ćemo vam dobra mjesta za jelo i kupanje ' +
          'te pokazati lokacije na kojima su snimani filmovi i serije kao što su Zvjezdani ratovi, Robin Hood, Igra prijestolja i mnogi drugi.</p><p>' +
          'Predlažemo i da kupite <a target="_blank" href="http://www.dubrovnikcard.com/language/hr/">Dubrovačku karticu</a>, s kojom možete ' +
          'posjetiti najznačajnije znamenitosti Grada. Dođite i uživajte u našem Gradu. Tu smo za svaku pomoć tijekom vašeg boravka.</p>',
        language: 'cro',
        header: 'O Dubrovniku'
      }
    ];
    this.dubrovnikFactsContent = duText.find(record => record.language === language);
  }

  ngOnDestroy() {
    this.langSubscription.unsubscribe();
  }
}
