import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleStore } from '../../stores/locale.store';
import { Icon } from '../icon/icon';

// The only link between the development and design sections: "Need design? →" on every development
// page and "Need development? →" on every design page. Rendered at the top of the footer.
@Component({
  selector: 'app-section-switch',
  imports: [RouterLink, Icon],
  templateUrl: './section-switch.html',
  styleUrl: './section-switch.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionSwitch {
  private readonly localeStore = inject(LocaleStore);

  /** The section the visitor is in now; the card links to the other one. */
  readonly section = input<'dev' | 'design'>('dev');

  protected readonly view = computed(() => {
    const s = this.localeStore.t().sectionSwitch;
    const prefix = this.localeStore.prefix();
    return this.section() === 'design'
      ? { title: s.toDevTitle, text: s.toDevText, button: s.toDevButton, link: this.localeStore.home(), icon: 'code' }
      : { title: s.toDesignTitle, text: s.toDesignText, button: s.toDesignButton, link: prefix + '/design', icon: 'palette' };
  });
}
