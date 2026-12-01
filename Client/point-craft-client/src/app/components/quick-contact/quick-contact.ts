import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CONTACT_LINKS } from '../../core/seo/site';
import { LocaleStore } from '../../stores/locale.store';
import { Icon } from '../icon/icon';

// Floating button in the bottom-right corner of every public page (it lives in SiteFooter):
// opens WhatsApp, Telegram and a phone call without scrolling to the contact form.
@Component({
  selector: 'app-quick-contact',
  imports: [Icon],
  templateUrl: './quick-contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'open.set(false)' },
})
export class QuickContact {
  protected readonly t = inject(LocaleStore).t;
  protected readonly links = CONTACT_LINKS;
  protected readonly open = signal(false);
}
