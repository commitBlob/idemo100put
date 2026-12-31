// Core
import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

// App specific
import { ApartmentDetailsService } from './apartment-details/apartment-details.service';
import { LanguagesService } from '../../shared/languages/languages.service';

// Models
import { Apartment, findApartment } from '../../shared/apartments/apartments';
import { NearbyPlaces } from './apartment-details/nearby-places.interface';
import { nearbyPlacesData } from './apartment-details/nearby-places.data';

@Component({
  templateUrl: './apartment.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ApartmentComponent implements OnInit, OnDestroy {
  apartmentName: string;
  private sub: any;
  langSubscription: Subscription;
  language: string;
  apartment: Apartment;
  nearbyPlaces: NearbyPlaces[];

  constructor(private route: ActivatedRoute,
              private router: Router,
              private apartmentDetailsService: ApartmentDetailsService,
              private languageService: LanguagesService) {

    this.sub = this.route.params.subscribe(params => {
      this.apartmentName = params['apartmentName'];
      if (!findApartment(this.apartmentName)) {
        this.router.navigate(['four-oh-four'], { skipLocationChange: true });
      }
    });

    this.langSubscription = languageService.subjectSourceAnnounced$.subscribe(
      (value) => {
        if (this.language !== value) {
          this.language = value;
          this.apartment = findApartment(this.apartmentName);
        }
      }
    );
  }

  public ngOnInit() {
    this.languageService.getLanguage();
    this.getNearbyPlaces(this.apartmentName);
  }

  public ngOnDestroy() {
    this.sub.unsubscribe();
    this.langSubscription.unsubscribe();
  }

  public getNearbyPlaces(apartment) {
    this.nearbyPlaces = nearbyPlacesData.filter(place => place.apartmentName === apartment);
  }

  closeBlock(event) {
    event.target.parentElement.classList.add('hide');
  }

  goToContactPage() {
    this.router.navigate(['contact-us']);
  }
}
