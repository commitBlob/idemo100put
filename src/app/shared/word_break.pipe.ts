import { Pipe, PipeTransform } from '@angular/core';

@Pipe({name: 'wordBreakPipe', standalone: false})
export class WordBreakPipe implements PipeTransform {
  transform(value: string): string {
    const newValue = value.replace('_', ' ');
    return `${newValue}`;
  }
}
