export interface Label {
  eng: string;
  cro: string;
}

/**
 * Short interface texts used across the site, in both languages.
 */
export const labels: { [key: string]: Label } = {
  // Navigation
  'nav.home': { eng: 'Home', cro: 'Početna' },
  'nav.croatiaFacts': { eng: 'Croatia Facts', cro: 'O Hrvatskoj' },
  'nav.dubrovnikFacts': { eng: 'Dubrovnik Facts', cro: 'O Dubrovniku' },
  'nav.location': { eng: 'Location', cro: 'Lokacija' },
  'nav.surroundings': { eng: 'Surroundings', cro: 'Okolica' },
  'nav.contactUs': { eng: 'Contact Us', cro: 'Kontakt' },

  // Apartment page
  'apartment.title': { eng: 'Apartment', cro: 'Apartman' },
  'apartment.note': { eng: 'Note', cro: 'Napomena' },
  'apartment.facilities': { eng: 'Facilities', cro: 'Sadržaji' },
  'apartment.nearbyPlaces': { eng: 'Nearby Places', cro: 'U blizini' },
  'gallery.hint': { eng: 'Click on the images to open gallery', cro: 'Kliknite na sliku za otvaranje galerije' },

  // Pricelist
  'pricelist.title': { eng: 'Pricelist', cro: 'Cjenik' },
  'pricelist.perNight': { eng: 'Prices are per night.', cro: 'Cijene su po noćenju.' },

  // Months
  'month.jan': { eng: 'Jan', cro: 'Sij' },
  'month.feb': { eng: 'Feb', cro: 'Vel' },
  'month.mar': { eng: 'Mar', cro: 'Ožu' },
  'month.apr': { eng: 'Apr', cro: 'Tra' },
  'month.may': { eng: 'May', cro: 'Svi' },
  'month.jun': { eng: 'Jun', cro: 'Lip' },
  'month.jul': { eng: 'Jul', cro: 'Srp' },
  'month.aug': { eng: 'Aug', cro: 'Kol' },
  'month.sep': { eng: 'Sep', cro: 'Ruj' },
  'month.oct': { eng: 'Oct', cro: 'Lis' },
  'month.nov': { eng: 'Nov', cro: 'Stu' },
  'month.dec': { eng: 'Dec', cro: 'Pro' },

  // Contact form
  'contact.name': { eng: 'Your Name', cro: 'Vaše ime' },
  'contact.email': { eng: 'Your Email', cro: 'Vaš email' },
  'contact.subject': { eng: 'Subject', cro: 'Predmet' },
  'contact.message': { eng: 'Your Message', cro: 'Vaša poruka' },
  'contact.apartment': { eng: 'Select Apartment', cro: 'Odaberite apartman' },
  'contact.bookingStart': { eng: 'Booking Start', cro: 'Datum dolaska' },
  'contact.bookingEnd': { eng: 'Booking End', cro: 'Datum odlaska' },
  'contact.bookingEnd.order': { eng: 'Departure must be after arrival.', cro: 'Odlazak mora biti nakon dolaska.' },
  'contact.submit': { eng: 'Submit', cro: 'Pošalji' },
  'contact.email.required': { eng: 'Please enter your email address.', cro: 'Molimo unesite svoju email adresu.' },
  'contact.email.pattern': { eng: 'Please enter a valid email address.', cro: 'Molimo unesite ispravnu email adresu.' },
  'contact.contactName.required': { eng: 'Please enter your name.', cro: 'Molimo unesite svoje ime.' },
  'contact.contactName.minlength': { eng: 'Minimum name length is 2 characters.', cro: 'Ime mora imati najmanje 2 znaka.' },
  'contact.contactName.maxlength': { eng: 'Maximum name length is 30 characters.', cro: 'Ime može imati najviše 30 znakova.' },
  'contact.message.required': { eng: 'Please enter your message.', cro: 'Molimo unesite svoju poruku.' },
  'contact.message.minlength': { eng: 'Minimum message length is 2 characters.', cro: 'Poruka mora imati najmanje 2 znaka.' },
  'contact.message.maxlength': { eng: 'Maximum message length is 500 characters.', cro: 'Poruka može imati najviše 500 znakova.' },
  'contact.sent.title': { eng: 'Message sent', cro: 'Poruka je poslana' },
  'contact.sent.text': {
    eng: 'Thank you for your message. We will be in touch shortly.',
    cro: 'Hvala na poruci. Javit ćemo vam se uskoro.'
  },
  'contact.failed.title': { eng: 'Message not sent', cro: 'Poruka nije poslana' },
  'contact.failed.text': {
    eng: 'Something went wrong and we could not send your message. Please try again, or email us at bakara.is@net.hr.',
    cro: 'Došlo je do pogreške i vaša poruka nije poslana. Pokušajte ponovno ili nam pišite na bakara.is@net.hr.'
  },
  'dialog.close': { eng: 'Close', cro: 'Zatvori' },

  // Croatia facts
  'cards.title': { eng: 'Cards Usage', cro: 'Kartično plaćanje' },
  'cards.text': {
    eng: 'MasterCard and Visa are widely accepted, but Diner’s Club and American Express can be used as well.',
    cro: 'MasterCard i Visa široko su prihvaćene, a mogu se koristiti i Diners Club i American Express.'
  },
  'power.title': { eng: 'Power Sockets', cro: 'Utičnice' },
  'power.text': {
    eng: 'In Croatia the power sockets are type C and F. The standard voltage is 230 V, and the standard frequency is 50 Hz.',
    cro: 'U Hrvatskoj se koriste utičnice tipa C i F. Standardni napon je 230 V, a frekvencija 50 Hz.'
  },
  'roaming.title': { eng: 'Mobile Data & Roaming', cro: 'Mobilni podaci i roaming' },
  'roaming.text': {
    eng: 'Since June 2017 there are no roaming charges for EU carriers within the European Union. ' +
      'For non-EU carriers please check roaming charges with your service provider.',
    cro: 'Od lipnja 2017. unutar Europske unije nema naknada za roaming za operatere iz EU-a. ' +
      'Ako vaš operater nije iz EU-a, provjerite cijene roaminga kod njega.'
  },
  'visa.title': { eng: 'Visa Requirements', cro: 'Vize i putovnice' },
  'visa.text': {
    eng: 'Croatia is a member of the European Union and the Schengen Area. EU citizens have freedom of movement and do not need a visa.',
    cro: 'Hrvatska je članica Europske unije i schengenskog prostora. Građani EU-a imaju slobodu kretanja i ne trebaju vizu.'
  },
  'visa.neighbours': {
    eng: 'Please note, that travelling to neighbouring countries (Bosnia & Herzegovina, Montenegro) will require a passport.',
    cro: 'Napominjemo da je za putovanje u susjedne zemlje (Bosna i Hercegovina, Crna Gora) potrebna putovnica.'
  },

  // Dubrovnik facts
  'interesting.title': { eng: 'Interesting', cro: 'Zanimljivosti' },
  'chart.month': { eng: 'Month', cro: 'Mjesec' },
  'chart.visitors.title': { eng: 'Visitors Amount Throughout the Year', cro: 'Broj posjetitelja kroz godinu' },
  'chart.visitors.axis': { eng: 'Visitors Amount', cro: 'Broj posjetitelja' },
  'chart.level.0': { eng: 'None', cro: 'Nema' },
  'chart.level.1': { eng: 'Low', cro: 'Nizak' },
  'chart.level.2': { eng: 'Average', cro: 'Prosječan' },
  'chart.level.3': { eng: 'Above Average', cro: 'Iznad prosjeka' },
  'chart.level.4': { eng: 'High', cro: 'Visok' },
  'chart.temperature.title': { eng: 'Average Temperature', cro: 'Prosječna temperatura' },
  'chart.temperature.axis': { eng: 'Temperature in °C', cro: 'Temperatura u °C' },
  'chart.temperature.low': { eng: 'Average Low', cro: 'Prosječna najniža' },
  'chart.temperature.high': { eng: 'Average High', cro: 'Prosječna najviša' },
  'chart.rainfall.title': { eng: 'Average Precipitation', cro: 'Prosječne padaline' },
  'chart.rainfall.axis': { eng: 'Rainfall in mm', cro: 'Padaline u mm' },
  'chart.rainfall.series': { eng: 'Rainfall', cro: 'Padaline' },

  // Surroundings
  'surroundings.more': { eng: 'Find out More', cro: 'Saznajte više' },
  'surroundings.return': { eng: 'Return', cro: 'Povratak' },

  // Page not found
  'notFound.text': {
    eng: 'Oh, it seems like you\'ve requested a page which isn\'t there anymore.',
    cro: 'Čini se da stranica koju ste tražili više ne postoji.'
  },
  'notFound.back': { eng: 'Press here to go back home', cro: 'Pritisnite ovdje za povratak na početnu stranicu' },

  'footer.rights': { eng: 'All rights reserved', cro: 'Sva prava pridržana' },
};

export function getLabel(key: string, language: string): string {
  const label = labels[key];
  return label ? label[language] || label.eng : key;
}
