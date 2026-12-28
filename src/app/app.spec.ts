import { Location } from '@angular/common';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { NgZone } from '@angular/core';
import { ComponentFixture, discardPeriodicTasks, fakeAsync as angularFakeAsync, TestBed, tick } from '@angular/core/testing';
import { MATERIAL_ANIMATIONS } from '@angular/material/core';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';


import { AppComponent } from './app.component';
import { AppModule } from './app.module';
import { ContactFormComponent } from './shared/contact-form/contact-form.component';
import { DialogsService } from './shared/dialogs/dialogs.service';
import { LanguagesService } from './shared/languages/languages.service';

/**
 * Every page is opened through the real routes, in both languages.
 */
describe('Website pages', () => {
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;
  let drawnTitles: string[];
  let originalGoogle: any;

  beforeEach(() => {
    drawnTitles = [];
    originalGoogle = (window as any).google;
    (window as any).google = fakeGoogle(drawnTitles);

    TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting(), { provide: MATERIAL_ANIMATIONS, useValue: { animationsDisabled: true } }]
    });
    fixture = TestBed.createComponent(AppComponent);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    fixture.destroy();
    (window as any).google = originalGoogle;
  });

  // Pages are closed inside the test, so a page that leaves a timer running fails it.
  // flush: false keeps that: by default fakeAsync now drains pending timers and passes.
  function fakeAsync(test: () => void) {
    return angularFakeAsync(() => {
      test();
      fixture.destroy();
    }, { flush: false });
  }

  function open(url: string, language = 'eng'): string {
    TestBed.inject(LanguagesService).languageChange(language);
    TestBed.inject(NgZone).run(() => router.navigateByUrl(url));
    return render();
  }

  function render(): string {
    tick();
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    return page().textContent.replace(/\s+/g, ' ');
  }

  function page(): HTMLElement {
    return fixture.nativeElement.querySelector('.content_wrapper');
  }

  const expected = [
    { url: '/welcome', eng: 'Welcome!', cro: 'Dobro nam došli!' },
    { url: '/cro-facts', eng: 'Euro - Official Currency', cro: 'Euro - službena valuta' },
    { url: '/du-facts', eng: 'Useful Links', cro: 'Korisne poveznice' },
    { url: '/location', eng: 'Apartments Location', cro: 'Lokacije Apartmana' },
    { url: '/surroundings', eng: 'Find out More', cro: 'Saznajte više' },
    { url: '/contact-us', eng: 'Get in Touch', cro: 'Pišite nam' },
    { url: '/policy', eng: 'Apartment Policy', cro: 'Kućna Pravila' },
  ];

  expected.forEach(({ url, eng, cro }) => {
    it(`shows ${url} in both languages`, fakeAsync(() => {
      expect(open(url, 'eng')).toContain(eng);
      TestBed.inject(LanguagesService).languageChange('cro');
      expect(render()).toContain(cro);
    }));
  });

  ['lokrum', 'cavtat', 'peljesac', 'mljet', 'korcula', 'elafiti', 'konavle', 'mostar'].forEach(name => {
    ['eng', 'cro'].forEach(language => {
      it(`opens the ${name} article from its card (${language})`, fakeAsync(() => {
        open('/surroundings', language);
        const image = page().querySelector(`.module_card_img[src*="${name}"]`) as HTMLElement;
        TestBed.inject(NgZone).run(() => image.click());
        render();
        expect(TestBed.inject(Location).path()).toBe(`/surroundings/${name}`);
        expect(page().querySelector('.article_container')).not.toBeNull();
      }));
    });
  });

  // Prices per night in euros: Jan-Mar and Nov-Dec, Apr, May-Jun and Sep-Oct, Jul-Aug
  const prices = {
    lavanda: [90, 100, 150, 170],
    'old-port': [90, 100, 150, 170],
    'old-town': [80, 100, 135, 150],
    'love-and-hope': [110, 140, 180, 200]
  };

  Object.keys(prices).forEach(name => {
    it(`shows prices per night for ${name}`, fakeAsync(() => {
      const [winter, april, summer, peak] = prices[name];
      const text = open(`/apartments/${name}`);
      const shown = Array.from(page().querySelectorAll('.pricelist-text')).map(el => parseInt(el.textContent, 10));
      expect(shown).toEqual([
        winter, winter, winter, april, summer, summer, peak, peak, summer, summer, winter, winter
      ]);
      expect(text).toContain('Prices are per night.');
      expect(open(`/apartments/${name}`, 'cro')).toContain('Cijene su po noćenju.');
    }));
  });

  it('includes the last photo of an apartment in the gallery', fakeAsync(() => {
    open('/apartments/lavanda');
    const openGallery = spyOn(TestBed.inject(DialogsService), 'openGallery');
    (page().querySelector('.image_container') as HTMLElement).click();
    const images = openGallery.calls.mostRecent().args[0];
    expect(images.length).toBe(10);
    expect(images[9]).toContain('10.jpg');
  }));

  it('shows apartment page texts in Croatian', fakeAsync(() => {
    const text = open('/apartments/love-and-hope', 'cro');
    ['Cjenik', 'Sadržaji', 'Klima uređaj', 'U blizini', 'Napomena'].forEach(label => expect(text).toContain(label));
  }));

  ['/nothing-here', '/apartments/nothing-here', '/surroundings/nothing-here'].forEach(url => {
    it(`shows the not found page for ${url}`, fakeAsync(() => {
      expect(open(url)).toContain('4-Oh-4');
    }));
  });

  it('sends /apartments to the home page', fakeAsync(() => {
    open('/apartments');
    expect(TestBed.inject(Location).path()).toBe('/welcome');
  }));

  it('does not mention Covid-19 or present the kuna as current', fakeAsync(() => {
    ['eng', 'cro'].forEach(language => {
      ['/cro-facts', '/du-facts'].forEach(url => {
        expect(open(url, language)).not.toMatch(/covid|korona|Kuna - Official/i);
      });
    });
  }));

  it('redraws charts when the language changes', fakeAsync(() => {
    open('/du-facts');
    expect(drawnTitles).toContain('Average Temperature');
    TestBed.inject(LanguagesService).languageChange('cro');
    render();
    expect(drawnTitles).toContain('Prosječna temperatura');
  }));

  it('translates the menu', fakeAsync(() => {
    open('/welcome', 'cro');
    expect(fixture.nativeElement.querySelector('.navigation').textContent).toContain('Početna');
  }));

  describe('contact form', () => {
    function control(name: string): HTMLInputElement {
      return page().querySelector(`[formControlName="${name}"]`);
    }

    function fill(name: string, value: string): void {
      control(name).value = value;
      control(name).dispatchEvent(new Event('input'));
      control(name).dispatchEvent(new Event('blur'));
      tick(800);
      fixture.detectChanges();
    }

    function send() {
      open('/contact-us');
      fill('contactName', 'Ana');
      fill('email', 'ana@example.com');
      fill('message', 'Is July free?');
      const confirm = spyOn(TestBed.inject(DialogsService), 'confirm');
      (page().querySelector('form button') as HTMLElement).click();
      const request = TestBed.inject(HttpTestingController).expectOne('./api/contactform.php');
      return { confirm, request };
    }

    it('sends the message to the PHP script and clears the form', angularFakeAsync(() => {
      const { confirm, request } = send();
      expect(JSON.parse(request.request.body).message).toBe('Is July free?');
      request.flush({ header: 'From the server', message: 'OK' });
      render();
      expect(confirm.calls.mostRecent().args[0]).toBe('Message sent');
      expect(control('message').value).toBe('');
      discardPeriodicTasks();
    }));

    it('sends the booking days exactly as picked', angularFakeAsync(() => {
      open('/contact-us');
      const form = fixture.debugElement.query(By.directive(ContactFormComponent)).componentInstance;
      form.contactForm.patchValue({
        contactName: 'Ana', email: 'ana@example.com', message: 'Hello', apartment: 'Lavanda',
        bookingStart: new Date(2027, 6, 10), bookingEnd: new Date(2027, 6, 17)
      });
      form.save();
      const body = JSON.parse(TestBed.inject(HttpTestingController).expectOne('./api/contactform.php').request.body);
      expect([body.bookingStart, body.bookingEnd]).toEqual(['2027-07-10', '2027-07-17']);
      discardPeriodicTasks();
    }));

    it('reads a typed booking date as day, then month', angularFakeAsync(() => {
      open('/contact-us');
      const form = fixture.debugElement.query(By.directive(ContactFormComponent)).componentInstance;
      form.contactForm.patchValue({ apartment: 'Lavanda' });
      render();
      const input: HTMLInputElement = page().querySelector('input.mat-datepicker-input');
      const type = (text: string) => {
        input.value = text;
        input.dispatchEvent(new Event('input'));
        return form.contactForm.value.bookingStart;
      };
      for (const text of ['5/7/2027', '05/07/27', '5.7.2027.', '5-7-2027']) {
        expect(type(text)).withContext(text).toEqual(new Date(2027, 6, 5));
      }
      expect(type('7/27/2027')).withContext('American order').toBeNull();
      type('5/7/2027');
      input.dispatchEvent(new Event('change'));
      input.dispatchEvent(new Event('blur'));
      expect(input.value).toBe('5/7/2027');
      discardPeriodicTasks();
    }));

    function chooseDates(start: Date, end: Date, language = 'eng') {
      open('/contact-us', language);
      const form = fixture.debugElement.query(By.directive(ContactFormComponent)).componentInstance;
      form.contactForm.patchValue({ contactName: 'Ana', email: 'ana@example.com', message: 'Hello', apartment: 'Lavanda' });
      render();
      form.contactForm.patchValue({ bookingStart: start, bookingEnd: end });
      render();
      return form;
    }

    function submitButton(): HTMLButtonElement {
      return page().querySelector('form button.app-button--');
    }

    const arrival = new Date(2027, 6, 10);
    const refused = [['before arrival', new Date(2027, 6, 7)], ['on the arrival day', new Date(2027, 6, 10)]];
    for (const [when, departure] of refused as [string, Date][]) {
      it(`refuses a departure ${when} and says why`, angularFakeAsync(() => {
        const form = chooseDates(arrival, departure);
        expect(page().textContent).toContain('Departure must be after arrival.');
        expect(submitButton().disabled).toBeTrue();
        form.save();
        TestBed.inject(HttpTestingController).expectNone('./api/contactform.php');
        discardPeriodicTasks();
      }));
    }

    it('accepts a departure the day after arrival', angularFakeAsync(() => {
      chooseDates(arrival, new Date(2027, 6, 11));
      expect(page().textContent).not.toContain('Departure must be after arrival.');
      expect(submitButton().disabled).toBeFalse();
      discardPeriodicTasks();
    }));

    it('refuses the dates when arrival is moved past departure', angularFakeAsync(() => {
      const form = chooseDates(arrival, new Date(2027, 6, 17));
      form.contactForm.patchValue({ bookingStart: new Date(2027, 6, 20) });
      render();
      expect(submitButton().disabled).toBeTrue();
      expect(page().textContent).toContain('Departure must be after arrival.');
      discardPeriodicTasks();
    }));

    it('greys out the arrival day and earlier in the departure calendar', angularFakeAsync(() => {
      chooseDates(arrival, null);
      const [start, end] = Array.from(page().querySelectorAll('input.mat-datepicker-input'));
      expect(end.getAttribute('min')).toBe('2027-07-11');
      expect(start.getAttribute('min')).not.toBe('2027-07-11');
      discardPeriodicTasks();
    }));

    it('explains a wrong departure in Croatian too', angularFakeAsync(() => {
      chooseDates(arrival, arrival, 'cro');
      expect(page().textContent).toContain('Odlazak mora biti nakon dolaska.');
      discardPeriodicTasks();
    }));

    it('keeps the message and explains when sending fails', angularFakeAsync(() => {
      const { confirm, request } = send();
      request.flush('', { status: 500, statusText: 'Server error' });
      render();
      expect(confirm.calls.mostRecent().args[0]).toBe('Message not sent');
      expect(control('message').value).toBe('Is July free?');
    }));

    it('explains an invalid email in the selected language', angularFakeAsync(() => {
      open('/contact-us');
      fill('email', 'not-an-email');
      expect(page().textContent).toContain('Please enter a valid email address.');
      TestBed.inject(LanguagesService).languageChange('cro');
      expect(render()).toContain('Molimo unesite ispravnu email adresu.');
    }));
  });
});

/** Stand-in for the Google Maps and Charts scripts, which are loaded from the web. */
function fakeGoogle(drawnTitles: string[]) {
  class Chart {
    draw(_: any, options: any) { drawnTitles.push(options.title); }
  }
  class Nothing {
    setMap() {}
    setContent() {}
    open() {}
    close() {}
  }
  return {
    charts: { load: () => {}, setOnLoadCallback: (callback: () => void) => callback() },
    visualization: { arrayToDataTable: Nothing, ColumnChart: Chart, LineChart: Chart, BarChart: Chart },
    maps: { Marker: Nothing, LatLng: Nothing, InfoWindow: Nothing, Map: Nothing, event: { addListener: () => {} } }
  };
}
