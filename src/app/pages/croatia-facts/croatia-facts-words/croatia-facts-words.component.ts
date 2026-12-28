// Core
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

// App specific
import { CroatiaFactsWordsService } from './croatia-facts-words.service';

// Models
import { Words } from './croatia-facts-words.interface';

@Component({
  selector: 'app-cro-words',
  templateUrl: './croatia-facts-words.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CroatiaFactsWordsComponent implements OnInit {

  words: Words[];

  constructor(private wordsService: CroatiaFactsWordsService) {
  }

  ngOnInit() {
    // this.wordsService.getWords().subscribe((result) => this.words = result);
  }
}
