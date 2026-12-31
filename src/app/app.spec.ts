import { Location } from '@angular/common';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { NgZone } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MATERIAL_ANIMATIONS } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';


import { AppComponent } from './app.component';
import { AppModule } from './app.module';
import { apartments, findApartment } from './shared/apartments/apartments';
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
  let restoreNote: () => void = () => {};

  beforeEach(() => {
    drawnTitles = [];
    originalGoogle = (window as any).google;
    (window as any).google = fakeGoogle(drawnTitles);
    // Angular's packages reach Vitest with native async/await, which fakeAsync cannot control.
    vi.useFakeTimers();

    TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting(), { provide: MATERIAL_ANIMATIONS, useValue: { animationsDisabled: true } }]
    });
    fixture = TestBed.createComponent(AppComponent);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
    (window as any).google = originalGoogle;
    restoreNote();
    restoreNote = () => {};
  });

  // Pages are closed inside the test, so a page that leaves a timer running fails it.
  function closingPages(test: () => Promise<void>) {
    return async () => {
      await test();
      fixture.destroy();
      expect(vi.getTimerCount(), 'timers still running after the page was closed').toBe(0);
    };
  }

  // Lets pending promises and the timers that are due run, on the fake clock
  async function pass(milliseconds = 0): Promise<void> {
    await vi.advanceTimersByTimeAsync(milliseconds);
  }

  async function open(url: string, language = 'eng'): Promise<string> {
    TestBed.inject(LanguagesService).languageChange(language);
    TestBed.inject(NgZone).run(() => router.navigateByUrl(url));
    return render();
  }

  async function render(): Promise<string> {
    await pass();
    fixture.detectChanges();
    await pass();
    fixture.detectChanges();
    return page().textContent.replace(/\s+/g, ' ');
  }

  // An editor may clear the note, so tests that need one bring their own.
  function withNote(shortName: string, note: string): void {
    const apartment = findApartment(shortName);
    const { eng, cro } = apartment;
    Object.assign(apartment, { eng: { ...eng, note }, cro: { ...cro, note } });
    restoreNote = () => Object.assign(apartment, { eng, cro });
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
    it(`shows ${url} in both languages`, closingPages(async () => {
      expect(await open(url, 'eng')).toContain(eng);
      TestBed.inject(LanguagesService).languageChange('cro');
      expect(await render()).toContain(cro);
    }));
  });

  ['lokrum', 'cavtat', 'peljesac', 'mljet', 'korcula', 'elafiti', 'konavle', 'mostar'].forEach(name => {
    ['eng', 'cro'].forEach(language => {
      it(`opens the ${name} article from its card (${language})`, closingPages(async () => {
        await open('/surroundings', language);
        const image = page().querySelector(`.module_card_img[src*="${name}"]`) as HTMLElement;
        TestBed.inject(NgZone).run(() => image.click());
        await render();
        expect(TestBed.inject(Location).path()).toBe(`/surroundings/${name}`);
        expect(page().querySelector('.article_container')).not.toBeNull();
      }));
    });
  });

  // Editors change prices, texts and photos at any time, so the tests compare with the content files, not fixed values.
  apartments.forEach(({ shortName, prices, address }) => {
    it(`shows the address and prices per night of ${shortName}`, closingPages(async () => {
      const text = await open(`/apartments/${shortName}`);
      const shown = Array.from(page().querySelectorAll('.pricelist-text')).map(el => parseFloat(el.textContent));
      expect(shown).toEqual([
        prices.jan, prices.feb, prices.mar, prices.apr, prices.may, prices.jun,
        prices.jul, prices.aug, prices.sep, prices.oct, prices.nov, prices.dec
      ]);
      expect(page().querySelector('.location_details').textContent).toContain(address);
      expect(text).toContain('Prices are per night.');
      expect(await open(`/apartments/${shortName}`, 'cro')).toContain('Cijene su po noćenju.');
    }));
  });

  it('shows the cover photo of every apartment on the home page', closingPages(async () => {
    await open('/welcome');
    const covers = Array.from(page().querySelectorAll('.apartment_image')).map(image => image.getAttribute('src'));
    expect(covers).toEqual(apartments.map(apartment => apartment.cover));
  }));

  it('includes the last photo of an apartment in the gallery', closingPages(async () => {
    await open('/apartments/lavanda');
    const openGallery = vi.spyOn(TestBed.inject(DialogsService), 'openGallery').mockImplementation(() => undefined as any);
    (page().querySelector('.image_container') as HTMLElement).click();
    const images = openGallery.mock.lastCall[0];
    expect(images).toEqual(findApartment('lavanda').photos);
  }));

  it('shows apartment page texts in Croatian', closingPages(async () => {
    const { cro, facilities } = findApartment('love-and-hope');
    withNote('love-and-hope', 'Do ulaza vode stepenice.');
    const text = await open('/apartments/love-and-hope', 'cro');
    ['Cjenik', 'Sadržaji', 'U blizini', 'Napomena: Do ulaza vode stepenice.'].forEach(label => expect(text).toContain(label));
    const names = Array.from(page().querySelectorAll('.facilities_icon_name')).map(el => el.textContent.trim());
    expect(names).toEqual(facilities.map(facility => facility.cro.trim()));
    const description = document.createElement('div');
    description.innerHTML = cro.description;
    expect(page().querySelector('.apartment_description').textContent).toBe(description.textContent);
  }));

  ['/nothing-here', '/apartments/nothing-here', '/surroundings/nothing-here'].forEach(url => {
    it(`shows the not found page for ${url}`, closingPages(async () => {
      expect(await open(url)).toContain('4-Oh-4');
    }));
  });

  it('sends /apartments to the home page', closingPages(async () => {
    await open('/apartments');
    expect(TestBed.inject(Location).path()).toBe('/welcome');
  }));

  it('does not mention Covid-19 or present the kuna as current', closingPages(async () => {
    for (const language of ['eng', 'cro']) {
      for (const url of ['/cro-facts', '/du-facts']) {
        expect(await open(url, language)).not.toMatch(/covid|korona|Kuna - Official/i);
      }
    }
  }));

  it('redraws charts when the language changes', closingPages(async () => {
    await open('/du-facts');
    expect(drawnTitles).toContain('Average Temperature');
    TestBed.inject(LanguagesService).languageChange('cro');
    await render();
    expect(drawnTitles).toContain('Prosječna temperatura');
  }));

  it('translates the menu', closingPages(async () => {
    await open('/welcome', 'cro');
    expect(fixture.nativeElement.querySelector('.navigation').textContent).toContain('Početna');
  }));

  describe('clicks', () => {
    const photos = findApartment('lavanda').photos;
    const last = photos[photos.length - 1];

    async function click(selector: string, index = 0): Promise<void> {
      (document.querySelectorAll(selector)[index] as HTMLElement).click();
      await render();
      TestBed.tick(); // dialogs live outside the fixture
    }

    const path = () => TestBed.inject(Location).path();

    it('moves through the photos with the arrows and dots', closingPages(async () => {
      await open('/apartments/lavanda');
      const photo = () => document.querySelector('.gallery_active_image img').getAttribute('src');
      await click('.image_container', 1);
      expect(photo()).toBe(photos[1]);
      await click('.gallery_chevron_right');
      expect(photo()).toBe(photos[2]);
      await click('.gallery_chevron_left');
      await click('.gallery_chevron_left');
      expect(photo()).toBe(photos[0]);
      await click('.gallery_chevron_left');
      expect(photo()).toBe(last);
      await click('.gallery_chevron_right');
      expect(photo()).toBe(photos[0]);
      await click('.dot', 5);
      expect(photo()).toBe(photos[5]);
      TestBed.inject(MatDialog).closeAll();
      await pass(500);
    }));

    // A finger (or a mouse, or a pen) going down on an element and coming up elsewhere
    async function swipe(selector: string, across: number, down = 0, pointerType = 'touch'): Promise<void> {
      const element = document.querySelector(selector);
      const send = (type: string, x: number, y: number) => element.dispatchEvent(
        new PointerEvent(type, { bubbles: true, isPrimary: true, pointerId: 1, pointerType, clientX: x, clientY: y }));
      send('pointerdown', 200, 200);
      send('pointerup', 200 + across, 200 + down);
      await render();
      TestBed.tick();
    }

    it('moves through the photos by swiping', closingPages(async () => {
      await open('/apartments/lavanda');
      const image = '.gallery_active_image img';
      const photo = () => document.querySelector(image).getAttribute('src');
      await click('.image_container', 1);
      await swipe(image, 120);
      expect(photo(), 'swipe right shows the next photo').toBe(photos[2]);
      await swipe(image, -120);
      expect(photo(), 'swipe left shows the previous photo').toBe(photos[1]);
      await swipe('.gallery_chevron_right', 120);
      expect(photo(), 'a swipe may start on an arrow').toBe(photos[2]);
      await swipe('.gallery_chevron_left', -120);
      expect(getComputedStyle(document.querySelector('.gallery_active_image')).touchAction,
        'up and down still scrolls, pinching still zooms').toBe('pan-y pinch-zoom');
      await swipe(image, -20);
      expect(photo(), 'a tap that slips is not a swipe').toBe(photos[1]);
      await swipe(image, -60, -200);
      expect(photo(), 'scrolling up or down is not a swipe').toBe(photos[1]);
      await swipe(image, -120, 0, 'mouse');
      expect(photo(), 'dragging with a mouse is not a swipe').toBe(photos[1]);

      const element = document.querySelector(image);
      const finger = (type: string, id: number, x: number) => element.dispatchEvent(
        new PointerEvent(type, { bubbles: true, isPrimary: id === 1, pointerId: id, pointerType: 'touch', clientX: x }));
      finger('pointerdown', 1, 200);
      finger('pointerdown', 2, 260);
      finger('pointerup', 1, 60);
      TestBed.tick();
      expect(photo(), 'two fingers zoom, they do not swipe').toBe(photos[1]);

      TestBed.inject(MatDialog).closeAll();
      await pass(500);
    }));

    it('swipes through the photos like a carousel, round both ends', closingPages(async () => {
      await open('/apartments/lavanda');
      const image = '.gallery_active_image img';
      const photo = () => document.querySelector(image).getAttribute('src');
      await click('.image_container', 0);
      await swipe(image, -120);
      expect(photo(), 'back from the first photo is the last one').toBe(last);
      await swipe(image, 120);
      expect(photo(), 'on from the last photo is the first one').toBe(photos[0]);
      TestBed.inject(MatDialog).closeAll();
      await pass(500);
    }));

    it('swipes through the Dubrovnik facts like a carousel, round both ends', closingPages(async () => {
      const random = vi.spyOn(Math, 'random').mockReturnValue(0); // start from the first fact
      await open('/du-facts');
      const dots = () => Array.from(page().querySelectorAll('.interesting_facts_container .dot'));
      const shown = () => dots().findIndex(dot => dot.classList.contains('active'));
      expect(shown()).toBe(0);
      await swipe('.active_quote_container', -120);
      expect(shown(), 'back from the first fact is the last one').toBe(dots().length - 1);
      await swipe('.active_quote_container', 120);
      expect(shown(), 'on from the last fact is the first one').toBe(0);
      await swipe('.active_quote_container', 120);
      expect(shown()).toBe(1);
      random.mockRestore();
    }));

    it('shows no note box without a note', closingPages(async () => {
      withNote('love-and-hope', undefined);
      await open('/apartments/love-and-hope');
      expect(page().querySelector('.warning_block')).toBeNull();
    }));

    it('closes the note on an apartment page', closingPages(async () => {
      withNote('love-and-hope', 'Stairs lead to the entrance.');
      await open('/apartments/love-and-hope');
      const note = page().querySelector('.warning_block');
      expect(getComputedStyle(note).animationName).toBe('none');
      await click('.dismiss_icon');
      expect(getComputedStyle(note).animationName).toBe('hide'); // fades the note out
    }));

    it('goes from an apartment to the contact page', closingPages(async () => {
      await open('/apartments/lavanda');
      await click('.contact_us');
      expect(path()).toBe('/contact-us');
    }));

    it('goes from an article back to the cards', closingPages(async () => {
      await open('/surroundings/lokrum');
      await click('.article_container button.app-button--');
      expect(path()).toBe('/surroundings');
    }));

    it('opens a page from the menu and closes the menu', closingPages(async () => {
      await open('/welcome');
      await click('.hamburger');
      expect(fixture.nativeElement.classList).toContain('menu_open');
      await click('.navigation_elements', 5);
      expect(path()).toBe('/contact-us');
      expect(fixture.nativeElement.classList).not.toContain('menu_open');
    }));

    it('changes the language with the flags, without reloading', closingPages(async () => {
      await open('/welcome');
      await click('app-lang img[alt="cro"]');
      expect(page().textContent).toContain('Dobro nam došli!');
      await click('app-lang img[alt="eng"]');
      expect(page().textContent).toContain('Welcome!');
    }));
  });

  describe('contact form', () => {
    function control(name: string): HTMLInputElement {
      return page().querySelector(`[formControlName="${name}"]`);
    }

    async function fill(name: string, value: string): Promise<void> {
      control(name).value = value;
      control(name).dispatchEvent(new Event('input'));
      control(name).dispatchEvent(new Event('blur'));
      await pass(800);
      fixture.detectChanges();
    }

    async function send() {
      await open('/contact-us');
      await fill('contactName', 'Ana');
      await fill('email', 'ana@example.com');
      await fill('message', 'Is July free?');
      const confirm = vi.spyOn(TestBed.inject(DialogsService), 'confirm').mockImplementation(() => undefined as any);
      (page().querySelector('form button') as HTMLElement).click();
      const request = TestBed.inject(HttpTestingController).expectOne('./api/contactform.php');
      return { confirm, request };
    }

    it('sends the message to the PHP script and clears the form', async () => {
      const { confirm, request } = await send();
      expect(JSON.parse(request.request.body).message).toBe('Is July free?');
      request.flush({ header: 'From the server', message: 'OK' });
      await render();
      expect(confirm.mock.lastCall[0]).toBe('Message sent');
      expect(control('message').value).toBe('');
    });

    it('sends the booking days exactly as picked', async () => {
      await open('/contact-us');
      const form = fixture.debugElement.query(By.directive(ContactFormComponent)).componentInstance;
      form.contactForm.patchValue({
        contactName: 'Ana', email: 'ana@example.com', message: 'Hello', apartment: 'Lavanda',
        bookingStart: new Date(2027, 6, 10), bookingEnd: new Date(2027, 6, 17)
      });
      form.save();
      const body = JSON.parse(TestBed.inject(HttpTestingController).expectOne('./api/contactform.php').request.body);
      expect([body.bookingStart, body.bookingEnd]).toEqual(['2027-07-10', '2027-07-17']);
    });

    it('reads a typed booking date as day, then month', async () => {
      await open('/contact-us');
      const form = fixture.debugElement.query(By.directive(ContactFormComponent)).componentInstance;
      form.contactForm.patchValue({ apartment: 'Lavanda' });
      await render();
      const input: HTMLInputElement = page().querySelector('input.mat-datepicker-input');
      const type = (text: string) => {
        input.value = text;
        input.dispatchEvent(new Event('input'));
        return form.contactForm.value.bookingStart;
      };
      for (const text of ['5/7/2027', '05/07/27', '5.7.2027.', '5-7-2027']) {
        expect(type(text), text).toEqual(new Date(2027, 6, 5));
      }
      expect(type('7/27/2027'), 'American order').toBeNull();
      type('5/7/2027');
      input.dispatchEvent(new Event('change'));
      input.dispatchEvent(new Event('blur'));
      expect(input.value).toBe('5/7/2027');
    });

    async function chooseDates(start: Date, end: Date, language = 'eng') {
      await open('/contact-us', language);
      const form = fixture.debugElement.query(By.directive(ContactFormComponent)).componentInstance;
      form.contactForm.patchValue({ contactName: 'Ana', email: 'ana@example.com', message: 'Hello', apartment: 'Lavanda' });
      await render();
      form.contactForm.patchValue({ bookingStart: start, bookingEnd: end });
      await render();
      return form;
    }

    function submitButton(): HTMLButtonElement {
      return page().querySelector('form button.app-button--');
    }

    const arrival = new Date(2027, 6, 10);
    const refused = [['before arrival', new Date(2027, 6, 7)], ['on the arrival day', new Date(2027, 6, 10)]];
    for (const [when, departure] of refused as [string, Date][]) {
      it(`refuses a departure ${when} and says why`, async () => {
        const form = await chooseDates(arrival, departure);
        expect(page().textContent).toContain('Departure must be after arrival.');
        expect(submitButton().disabled).toBe(true);
        form.save();
        TestBed.inject(HttpTestingController).expectNone('./api/contactform.php');
      });
    }

    it('accepts a departure the day after arrival', async () => {
      await chooseDates(arrival, new Date(2027, 6, 11));
      expect(page().textContent).not.toContain('Departure must be after arrival.');
      expect(submitButton().disabled).toBe(false);
    });

    it('refuses the dates when arrival is moved past departure', async () => {
      const form = await chooseDates(arrival, new Date(2027, 6, 17));
      form.contactForm.patchValue({ bookingStart: new Date(2027, 6, 20) });
      await render();
      expect(submitButton().disabled).toBe(true);
      expect(page().textContent).toContain('Departure must be after arrival.');
    });

    it('greys out the arrival day and earlier in the departure calendar', async () => {
      await chooseDates(arrival, null);
      const [start, end] = Array.from(page().querySelectorAll('input.mat-datepicker-input'));
      expect(end.getAttribute('min')).toBe('2027-07-11');
      expect(start.getAttribute('min')).not.toBe('2027-07-11');
    });

    it('explains a wrong departure in Croatian too', async () => {
      await chooseDates(arrival, arrival, 'cro');
      expect(page().textContent).toContain('Odlazak mora biti nakon dolaska.');
    });

    it('keeps the message and explains when sending fails', async () => {
      const { confirm, request } = await send();
      request.flush('', { status: 500, statusText: 'Server error' });
      await render();
      expect(confirm.mock.lastCall[0]).toBe('Message not sent');
      expect(control('message').value).toBe('Is July free?');
    });

    it('explains an invalid email in the selected language', async () => {
      await open('/contact-us');
      await fill('email', 'not-an-email');
      expect(page().textContent).toContain('Please enter a valid email address.');
      TestBed.inject(LanguagesService).languageChange('cro');
      expect(await render()).toContain('Molimo unesite ispravnu email adresu.');
    });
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
