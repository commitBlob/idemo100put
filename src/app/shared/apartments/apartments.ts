// Texts, prices and photos are edited through Pages CMS (see .pages.yml), which writes these JSON files.
// scripts/check-content.js checks them before every build.
import lavanda from '../../../content/apartments/lavanda.json';
import loveAndHope from '../../../content/apartments/love-and-hope.json';
import oldPort from '../../../content/apartments/old-port.json';
import oldTown from '../../../content/apartments/old-town.json';

export interface ApartmentText {
  description: string;
  note?: string;
}

export interface ApartmentContent {
  address: string;
  cover: string;
  photos: string[];
  prices: { [month: string]: number };
  facilities?: { icon: string; eng: string; cro: string }[];
  eng: ApartmentText;
  cro: ApartmentText;
}

export interface Apartment extends ApartmentContent {
  shortName: string;
  name: string;
  // Name on the home page, the tabs and the map
  fullName: string;
}

export const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

// Editors may leave optional fields out, so the type inferred from today's JSON is not used.
const content = (json: unknown) => json as ApartmentContent;

export const apartments: Apartment[] = [
  { shortName: 'love-and-hope', name: 'Love & Hope', fullName: 'Love & Hope', ...content(loveAndHope) },
  { shortName: 'lavanda', name: 'Lavanda', fullName: 'Lavanda', ...content(lavanda) },
  { shortName: 'old-port', name: 'Old Port', fullName: 'Old Port', ...content(oldPort) },
  { shortName: 'old-town', name: 'Dubrovnik Center', fullName: 'Apartment Dubrovnik Center', ...content(oldTown) },
];

export const findApartment = (shortName: string) => apartments.find(apartment => apartment.shortName === shortName);
