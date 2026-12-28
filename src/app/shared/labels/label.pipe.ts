import { Pipe, PipeTransform } from '@angular/core';

import { LanguagesService } from '../languages/languages.service';
import { getLabel } from './labels.data';

/**
 * Shows an interface text in the selected language: {{ 'nav.home' | label }}
 * Impure, so that texts update when the visitor switches language.
 */
@Pipe({ name: 'label', pure: false, standalone: false })
export class LabelPipe implements PipeTransform {
  constructor(private languagesService: LanguagesService) {
  }

  transform(key: string): string {
    return getLabel(key, this.languagesService.languageSelected);
  }
}
