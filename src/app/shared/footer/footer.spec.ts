import { TestBed } from '@angular/core/testing';

import { version } from '../../../environments/version';
import { FooterComponent } from './footer.component';
import { FooterModule } from './footer.module';
import { LanguagesService } from '../languages/languages.service';

describe('Footer', () => {
  it('shows which version of the website is live', () => {
    TestBed.configureTestingModule({ imports: [FooterModule], providers: [LanguagesService] });
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.version').textContent).toContain(version);
  });
});
