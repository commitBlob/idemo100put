// Core
import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { of, throwError } from 'rxjs';

@Injectable()
export class ContactFormService {
  constructor(private http: HttpClient) {
  }

  public submitForm(newSubmission) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post('./api/contactform.php', JSON.stringify(newSubmission), {headers});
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
