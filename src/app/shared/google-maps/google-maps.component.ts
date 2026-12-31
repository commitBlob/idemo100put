// Core
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';

// Models
import { Markers } from './markers/markers.interface';
import { findApartment } from '../apartments/apartments';

declare var google: any;

// Google shows the description as HTML, and editors type the address.
const addressOf = (shortName: string) => findApartment(shortName).address.replace(/&/g, '&amp;').replace(/</g, '&lt;');

@Component({
  selector: 'app-maps',
  templateUrl: './google-maps.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class GoogleMapsComponent implements OnInit, OnDestroy {

  private map: any;
  markers: Markers[] = [
    {
      label: 'A',
      latitude: 42.641656,
      longitude: 18.118510,
      title: 'Lavanda',
      description: `<h3>Lavanda</h3><p>Address: ${addressOf('lavanda')}</p>`
    },
    {
      label: 'B',
      latitude: 42.6420,
      longitude: 18.1209,
      title: 'Love & Hope',
      description: `<h3>Love & Hope</h3><p>Address: ${addressOf('love-and-hope')}</p>`
    },
    {
      label: 'C',
      latitude: 42.641666,
      longitude: 18.118516,
      title: 'Old Port',
      description: `<h3>Old Port</h3><p>Address: ${addressOf('old-port')}</p>`
    },
    {
      label: 'D',
      latitude: 42.639793,
      longitude: 18.107729,
      title: 'Apartment Dubrovnik Center',
      description: `<h3>Apartment Dubrovnik Center</h3><p>Address: ${addressOf('old-town')}</p>`
    }
  ];

  lat = 42.642040;
  lng = 18.113012;
  zoom = 15;

  constructor() {
  }

  ngOnInit(): void {
    if (this.mapsReady()) {
      this.initMap();
    } else {
      // The Google script loads on its own; the window's load event fires after it
      window.addEventListener('load', this.initWhenLoaded);
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('load', this.initWhenLoaded);
  }

  private initWhenLoaded = () => {
    if (this.mapsReady()) {
      this.initMap();
    }
  };

  private mapsReady(): boolean {
    return !!((window as any).google && (window as any).google.maps);
  }

  initMap(): void {
    const mapCanvas = document.getElementById('map');
    let marker = new google.maps.Marker();
    const mapCenter = new google.maps.LatLng(this.lat, this.lng);

    const mapOptions = {
      center: mapCenter,
      zoom: this.zoom,
      streetViewControl: false,
    };
    const infoWindow = new google.maps.InfoWindow();
    function closeInfoWindow() {
      setTimeout(function() {
        infoWindow.close();
        }, 4000);
    }

    this.map = new google.maps.Map(mapCanvas, mapOptions);
    this.markers.forEach((element) => {
      marker = new google.maps.Marker({
        position: new google.maps.LatLng(element.latitude, element.longitude),
        map: this.map,
        tittle: element.title,
        label: element.label
      });
      google.maps.event.addListener(marker, 'click', ((mar) => () => {
          infoWindow.setContent(element.description);
          infoWindow.open(this.map, mar);
          closeInfoWindow();
        })(marker));
    });
    marker.setMap(this.map);
  }
}
