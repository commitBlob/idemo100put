// Core
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

// Models
import { Words } from './croatia-facts-words.interface';

@Injectable()
export class CroatiaFactsWordsService {
  constructor( private  http: HttpClient) {}

  getWords(): Observable<any> {
    return this.http.get('./api/words').pipe(catchError(this.handleError));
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
