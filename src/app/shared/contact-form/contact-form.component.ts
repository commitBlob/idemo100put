// Core
import { Component, OnInit, ViewChild, ViewContainerRef, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, FormGroupDirective, Validators, ValidatorFn } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

// App specific
import { ContactFormService } from './contact-form-service/contact-form.service';
import { DialogsService } from '../dialogs/dialogs.service';
import { getLabel } from '../labels/labels.data';
import { LanguagesService } from '../languages/languages.service';
import { Contact } from './contact-form';

// Dates
import { addDays } from 'date-fns/addDays';
import { differenceInCalendarDays } from 'date-fns/differenceInCalendarDays';
import { format } from 'date-fns/format';
import { startOfToday } from 'date-fns/startOfToday';

// Prices are per night, so departure has to be a later day than arrival.
const stayOfAtLeastOneNight: ValidatorFn = group => {
  const { bookingStart, bookingEnd } = group.value;
  return bookingStart && bookingEnd && differenceInCalendarDays(bookingEnd, bookingStart) < 1
    ? { departureNotAfterArrival: true } : null;
};

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ContactFormComponent implements OnInit {

  contactForm: UntypedFormGroup;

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
  minDate = new Date();
  // First day the departure calendar offers: the day after arrival
  earliestDeparture = this.minDate;

  emailRegex = /^(([^<>()\[\]\\.,;:\s@']+(\.[^<>()\[\]\\.,;:\s@']+)*)|('.+'))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  // Label key of the message shown under each field
  errorKeys: { [controlName: string]: string } = {};
  sending = false;

  @ViewChild(FormGroupDirective) private formDirective: FormGroupDirective;

  constructor(private formBuilder: UntypedFormBuilder,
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
      bookingEnd: '',
      website: ''
    }, { validators: stayOfAtLeastOneNight });

    this.contactForm.get('bookingStart').valueChanges.subscribe((arrival: Date | null) => {
      this.earliestDeparture = arrival && arrival >= startOfToday() ? addDays(arrival, 1) : this.minDate;
    });

    ['email', 'contactName', 'message'].forEach(name => {
      this.contactForm.get(name).valueChanges.pipe(debounceTime(800)).subscribe(() => this.setErrorKey(name));
    });
  }

  save() {
    if (!this.contactForm.valid || this.sending) {
      return;
    }

    const formObject: Contact = {
      apartment: this.contactForm.value.apartment,
      bookingEnd: this.formatDate(this.contactForm.value.bookingEnd),
      bookingStart: this.formatDate(this.contactForm.value.bookingStart),
      contactName: this.contactForm.value.contactName,
      email: this.contactForm.value.email,
      message: this.contactForm.value.message,
      subject: this.contactForm.value.subject,
      website: this.contactForm.value.website
    };

    this.sending = true;
    this.contactFormService.submitForm(formObject).subscribe(
      () => {
        this.sending = false;
        this.formDirective.resetForm({ subject: '', apartment: '', bookingStart: '', bookingEnd: '', website: '' });
        this.messageDialog(this.label('contact.sent.title'), this.label('contact.sent.text'));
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

  // Send the day the visitor picked. A full timestamp is converted to UTC, which can be the day before.
  private formatDate(date: Date | null): string {
    return date ? format(date, 'yyyy-MM-dd') : '';
  }

  private label(key: string): string {
    return getLabel(key, this.languagesService.languageSelected);
  }
}
