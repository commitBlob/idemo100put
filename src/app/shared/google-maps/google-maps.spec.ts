import { TestBed } from '@angular/core/testing';

import { findApartment } from '../apartments/apartments';
import { GoogleMapsComponent } from './google-maps.component';

describe('Map', () => {
  let originalGoogle: any;
  let mapsDrawn: number;

  beforeEach(() => {
    originalGoogle = (window as any).google;
    // The charts script can create "google" before the maps script arrives
    (window as any).google = {};
    mapsDrawn = 0;
    TestBed.configureTestingModule({ declarations: [GoogleMapsComponent] });
  });

  afterEach(() => {
    (window as any).google = originalGoogle;
  });

  function mapsScriptArrives() {
    class Nothing {
      setMap() {}
    }
    class FakeMap {
      constructor() { mapsDrawn++; }
    }
    (window as any).google.maps = {
      Marker: Nothing, LatLng: Nothing, InfoWindow: Nothing, Map: FakeMap, event: { addListener: () => {} }
    };
    window.dispatchEvent(new Event('load'));
  }

  it('is drawn once the Google script has loaded', () => {
    const fixture = TestBed.createComponent(GoogleMapsComponent);
    fixture.detectChanges();
    expect(mapsDrawn).toBe(0);

    mapsScriptArrives();
    expect(mapsDrawn).toBe(1);
  });

  it('is not drawn after the visitor has left the page', () => {
    const fixture = TestBed.createComponent(GoogleMapsComponent);
    fixture.detectChanges();
    fixture.destroy();

    mapsScriptArrives();
    expect(mapsDrawn).toBe(0);
  });

  it('shows the address an editor typed', () => {
    const { markers } = TestBed.createComponent(GoogleMapsComponent).componentInstance;
    const addresses = markers.map(marker => new DOMParser().parseFromString(marker.description, 'text/html').querySelector('p').textContent);
    expect(addresses).toEqual(['lavanda', 'love-and-hope', 'old-port', 'old-town']
      .map(shortName => `Address: ${findApartment(shortName).address}`));
  });
});
