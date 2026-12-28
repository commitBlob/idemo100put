// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

// App specific
import { ApartmentDetails } from './apartment-details.interface';
import { NearbyPlaces } from './nearby-places.interface';

@Injectable()
export class ApartmentDetailsService {
  constructor(private http: HttpClient) {
  }

  getApartmentData(apartmentShortName, language): Observable<any> {
    return this.http.get('./api/apartments/' + apartmentShortName + '/' + language).pipe(catchError(this.handleError));
  }

  getNearbys(apartmentShortName): Observable<any> {
    return this.http.get('./api/nearbys/' + apartmentShortName).pipe(catchError(this.handleError));
  }

  /**
   * Handle HTTP error
   */
  private handleError(error: any) {
    const errMsg = (error.message) ? error.message :
      error.status ? `${error.status} - ${error.statusText}` : 'Server error';
    console.error(errMsg);
    return of(throwError(errMsg));
  }
}
