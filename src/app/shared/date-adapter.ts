// Core
import { Injectable } from '@angular/core';
import { MatDateFormats } from '@angular/material/core';
import { DateFnsAdapter } from '@angular/material-date-fns-adapter';

@Injectable()
export class SiteDateAdapter extends DateFnsAdapter {
  // Calendar headings read "Mo Tu We"; the stock adapter gives single letters.
  getDayOfWeekNames(style: 'long' | 'short' | 'narrow'): string[] {
    return style === 'narrow'
      ? [0, 1, 2, 3, 4, 5, 6].map(day => this.format(new Date(2017, 0, day + 1), 'EEEEEE'))
      : super.getDayOfWeekNames(style);
  }
}

// Guests may type a date: day first, with slashes, dots or dashes, and a short or full year.
// The two-digit year comes first in each pair, or "27" would be read as the year 27.
export const siteDateFormats: MatDateFormats = {
  parse: {
    dateInput: ['d/M/yy', 'd/M/yyyy', 'd.M.yy', 'd.M.yyyy', 'd.M.yy.', 'd.M.yyyy.', 'd-M-yy', 'd-M-yyyy']
  },
  display: {
    dateInput: 'd/M/yyyy',
    monthYearLabel: 'LLL uuuu',
    dateA11yLabel: 'd MMMM yyyy',
    monthYearA11yLabel: 'LLLL uuuu'
  }
};
