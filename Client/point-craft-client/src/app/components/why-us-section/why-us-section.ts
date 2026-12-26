import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Icon } from '../icon/icon';
import { LocaleStore } from '../../stores/locale.store';
import { RevealOnScroll } from '../../shared/reveal-on-scroll.directive';
import { Spotlight } from '../../shared/spotlight.directive';

/** «Почему мы» on the home page: the client-facing reasons to pick us, gathered in one place. */
@Component({
  selector: 'app-why-us-section',
  imports: [RevealOnScroll, Spotlight, Icon],
  templateUrl: './why-us-section.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyUsSection {
  protected readonly t = inject(LocaleStore).t;
}
