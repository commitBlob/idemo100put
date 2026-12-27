// App specific
import { NavLinks } from './navigation-links.interface';


export const GlobalNavigation: NavLinks[] = [
  {
    linkName: 'nav.home',
    linkPath: 'welcome',
    linkIcon: 'home'
  },
  // {
  //   linkName: 'About Us',
  //   linkPath: 'about-us',
  //   linkIcon: 'people',
  // },
  {
    linkName: 'nav.croatiaFacts',
    linkPath: 'cro-facts',
    linkIcon: 'assistant_photo',
  },
  {
    linkName: 'nav.dubrovnikFacts',
    linkPath: 'du-facts',
    linkIcon: 'local_activity',
  },
  {
    linkName: 'nav.location',
    linkPath: 'location',
    linkIcon: 'place',
  },
  // {
  //   linkName: 'Policy',
  //   linkPath: 'policy',
  //   linkIcon: 'content_paste',
  // },
  {
    linkName: 'nav.surroundings',
    linkPath: 'surroundings',
    linkIcon: 'landscape',
  },
  {
    linkName: 'nav.contactUs',
    linkPath: 'contact-us',
    linkIcon: 'chat',
  }
];
