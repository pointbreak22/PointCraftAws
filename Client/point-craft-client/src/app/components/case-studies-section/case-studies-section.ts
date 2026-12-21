import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';
import { ContentStore } from '../../stores/content.store';
import { LocaleStore } from '../../stores/locale.store';
import { RevealOnScroll } from '../../shared/reveal-on-scroll.directive';
import { Spotlight } from '../../shared/spotlight.directive';
import { CASE_COVER_SIZE, CASE_MEDIA, caseCoverUrl } from '../../i18n/case-media';

@Component({
  selector: 'app-case-studies-section',
  imports: [Icon, RevealOnScroll, RouterLink, Spotlight],
  templateUrl: './case-studies-section.html',
  styleUrl: './case-studies-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudiesSection {
  protected readonly contentStore = inject(ContentStore);
  private readonly localeStore = inject(LocaleStore);
  protected readonly t = this.localeStore.t;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly contentPrefix = this.localeStore.contentPrefix;
  protected readonly locale = this.localeStore.locale;
  protected readonly contentLocale = this.localeStore.contentLocale;
  protected readonly caseMedia = CASE_MEDIA;
  protected readonly coverSize = CASE_COVER_SIZE;
  protected readonly coverUrl = caseCoverUrl;
}
