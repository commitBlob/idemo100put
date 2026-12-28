// Core
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

// Models
import { Content } from './content.interface';

@Injectable()
export class ContentService {
  constructor(private http: HttpClient) {
  }

  getLandingContent(language): Observable<any> {
    return this.http.get('./api/landingcontent/' + language).pipe(catchError(this.handleError));
  }

  getAboutUsContent(language): Observable<any> {
    return this.http.get('./api/aboutcontent/' + language).pipe(catchError(this.handleError));
  }

  getContactUsContent(language): Observable<any> {
    return this.http.get('./api/contactcontent/' + language).pipe(catchError(this.handleError));
  }

  getCroatiaFactsContent(language): Observable<any> {
    return this.http.get('./api/crofacts/' + language).pipe(catchError(this.handleError));
  }

  getDubrovnikFactsContent(language): Observable<any> {
    return this.http.get('./api/dufacts/' + language).pipe(catchError(this.handleError));
  }

  getSurroundingsContent(language): Observable<any> {
    return this.http.get('./api/surroundings/' + language).pipe(catchError(this.handleError));
  }

  getPolicyContent(language): Observable<any> {
    return this.http.get('./api/policy/' + language).pipe(catchError(this.handleError));
  }

  getCroMoneyContent(language): Observable<any> {
    return this.http.get('./api/cromoney/' + language).pipe(catchError(this.handleError));
  }

  getDuFactsUsefulContent(language): Observable<any> {
    return this.http.get('./api/dufactsuseful/' + language).pipe(catchError(this.handleError));
  }

  getDuFactsInteresting(language): Observable<any> {
    return this.http.get('./api/interestingFacts/' + language).pipe(catchError(this.handleError));
  }

  getDuFactsBusiestMonths(language): Observable<any> {
    return this.http.get('./api/busiestmonths/' + language).pipe(catchError(this.handleError));
  }

  public getDuWeRecommendContent(language): Observable<any> {
    return this.http.get('./api/werecommend/' + language).pipe(catchError(this.handleError));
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
