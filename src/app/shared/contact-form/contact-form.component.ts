// Core
import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormBuilder, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import 'rxjs/add/operator/debounceTime';

// App specific
import { ContactFormService } from './contact-form-service/contact-form.service';
import { DialogsService } from '../dialogs/dialogs.service';
import { getLabel } from '../labels/labels.data';
import { LanguagesService } from '../languages/languages.service';
import { Contact } from './contact-form';

// Moment
import * as moment from 'moment/moment';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
})
export class ContactFormComponent implements OnInit {

  contactForm: FormGroup;

  apartmentDetails = [
    {
      name: 'Apartment Dubrovnik Center'
    },
    {
      name: 'Lavanda'
    },
    {
      name: 'Love & Hope'
    },
    {
      name: 'Old Port'
    }
  ];
  minDate = moment();

  // tslint:disable-next-line
  emailRegex = /^(([^<>()\[\]\\.,;:\s@']+(\.[^<>()\[\]\\.,;:\s@']+)*)|('.+'))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  // Label key of the message shown under each field
  errorKeys: { [controlName: string]: string } = {};
  sending = false;

  @ViewChild(FormGroupDirective) private formDirective: FormGroupDirective;

  constructor(private formBuilder: FormBuilder,
              private contactFormService: ContactFormService,
              private dialogService: DialogsService,
              private viewContainerRef: ViewContainerRef,
              private languagesService: LanguagesService) {}

  ngOnInit(): void {
    this.contactForm = this.formBuilder.group({
      contactName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
      email: ['', [Validators.required, Validators.pattern(this.emailRegex)]],
      subject: '',
      message: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(500)]],
      apartment: '',
      bookingStart: '',
      bookingEnd: ''
    });

    ['email', 'contactName', 'message'].forEach(name => {
      this.contactForm.get(name).valueChanges.debounceTime(800).subscribe(() => this.setErrorKey(name));
    });
  }

  save() {
    if (!this.contactForm.valid || this.sending) {
      return;
    }

    const formObject: Contact = {
      apartment: this.contactForm.value.apartment,
      bookingEnd: this.contactForm.value.bookingEnd,
      bookingStart: this.contactForm.value.bookingStart,
      contactName: this.contactForm.value.contactName,
      email: this.contactForm.value.email,
      message: this.contactForm.value.message,
      subject: this.contactForm.value.subject
    };

    this.sending = true;
    this.contactFormService.submitForm(formObject).subscribe(
      (res) => {
        this.sending = false;
        this.formDirective.resetForm({ subject: '', apartment: '', bookingStart: '', bookingEnd: '' });
        this.messageDialog(res['header'], res['message']);
      },
      () => {
        // Keep what the visitor typed, so that they can try again
        this.sending = false;
        this.messageDialog(this.label('contact.failed.title'), this.label('contact.failed.text'));
      }
    );
  }

  setErrorKey(name: string): void {
    const control = this.contactForm.get(name);
    const error = (control.touched || control.dirty) && control.errors && Object.keys(control.errors)[0];
    this.errorKeys[name] = error ? `contact.${name}.${error}` : '';
  }

  messageDialog(title: string, message: string) {
    this.dialogService.confirm(title, message, this.viewContainerRef);
  }

  private label(key: string): string {
    return getLabel(key, this.languagesService.languageSelected);
  }
}
