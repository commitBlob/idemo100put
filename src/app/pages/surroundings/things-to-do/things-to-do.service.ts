// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

// Models
import { ThingsToDo } from './things-to-do.interface';

@Injectable()
export class ThingsToDoService {
  constructor(private http: HttpClient) {
  }

  getToDoList(language): Observable<any> {
    return this.http.get('/api/thingstodo/' + language).pipe(catchError(this.handleError));
  }

  getActivity(language, activityName): Observable<any> {
    return this.http.get('/api/thingstodo/' + activityName + '/' + language).pipe(catchError(this.handleError));
  }

  getBanner(activityShortName): Observable<any> {
    return this.http.get('/api/activitybanner/' + activityShortName).pipe(catchError(this.handleError));
  }

  getSideTable(language, activityName): Observable<any> {
    return this.http.get('/api/ttd-side/' + activityName + '/' + language).pipe(catchError(this.handleError));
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
