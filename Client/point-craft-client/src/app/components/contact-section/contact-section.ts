import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnalyticsService } from '../../core/analytics/analytics.service';
import { Icon } from '../icon/icon';
import { ContactService } from '../../services/contact.service';
import { CONTACT_EMAIL, CONTACT_LINKS, CONTACT_PHONE_DISPLAY } from '../../core/seo/site';
import { DESIGN_SERVICES } from '../../i18n/design-services';
import { ContentStore } from '../../stores/content.store';
import { EstimateStore } from '../../stores/estimate.store';
import { LocaleStore } from '../../stores/locale.store';
import { RevealOnScroll } from '../../shared/reveal-on-scroll.directive';

type ContactMethod = 'whatsapp' | 'telegram' | 'viber' | 'phone' | 'email';

@Component({
  selector: 'app-contact-section',
  imports: [ReactiveFormsModule, Icon, RevealOnScroll],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly analytics = inject(AnalyticsService);
  protected readonly contentStore = inject(ContentStore);
  private readonly localeStore = inject(LocaleStore);
  protected readonly t = this.localeStore.t;

  /** 'design' on the design pages: design headings and only design services in the dropdown. */
  readonly variant = input<'dev' | 'design'>('dev');

  protected readonly view = computed(() => {
    const t = this.t();
    if (this.variant() === 'design') {
      const locale = this.localeStore.locale();
      return {
        heading: t.design.contactHeading,
        subheading: t.design.contactSubheading,
        badge: t.contact.badge,
        projectTypeLabel: t.design.contactServiceLabel,
        messageLabel: t.design.contactMessageLabel,
        // Sent as "Дизайн: …" so a design request is told apart from a development one in the inbox.
        options: DESIGN_SERVICES.map((service) => {
          const title = service.text[locale].title;
          return { id: service.slug, label: title, value: `${t.design.requestPrefix}: ${title}` };
        }),
      };
    }
    return {
      heading: t.contact.heading,
      subheading: t.contact.subheading,
      badge: t.contact.badge,
      projectTypeLabel: t.contact.projectTypeLabel,
      messageLabel: t.contact.messageLabel,
      options: this.contentStore.services().map((service) => ({ id: service.id, label: service.title, value: service.title })),
    };
  });
  protected readonly links = CONTACT_LINKS;
  protected readonly phoneDisplay = CONTACT_PHONE_DISPLAY;
  protected readonly email = CONTACT_EMAIL;

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);
  protected readonly sendFailed = signal(false);

  protected readonly form = this.fb.group({
    name: this.fb.control('', Validators.required),
    contactMethod: this.fb.control<ContactMethod>('whatsapp'),
    contact: this.fb.control('', Validators.required),
    projectType: this.fb.control(''),
    message: this.fb.control('', Validators.required),
    // Honeypot: real visitors never see this field, so anything a bot's autofill puts here
    // marks the submission as spam. See ContactRequestsController.Submit.
    website: this.fb.control(''),
  });

  constructor() {
    // A calculator estimate from /prices arrives here once, pre-filling the message.
    const draft = inject(EstimateStore).takeDraft();
    if (draft) this.form.controls.message.setValue(draft.message);
  }

  /** Order of the "how to reach you" dropdown; WhatsApp first, as most leads ask for it. */
  protected readonly contactMethods: readonly ContactMethod[] = ['whatsapp', 'telegram', 'viber', 'phone', 'email'];
  protected readonly selectedMethod = toSignal(this.form.controls.contactMethod.valueChanges, {
    initialValue: this.form.controls.contactMethod.value,
  });
  protected readonly contactInputType = computed(() => (this.selectedMethod() === 'email' ? 'email' : 'text'));
  protected readonly contactInputMode = computed(() => {
    const method = this.selectedMethod();
    // Messengers take a username too, so their keyboard must have letters; only a call is digits-only.
    return method === 'email' ? 'email' : method === 'phone' ? 'tel' : 'text';
  });
  protected readonly contactAutocomplete = computed(() => {
    const method = this.selectedMethod();
    return method === 'email' ? 'email' : method === 'phone' ? 'tel' : 'off';
  });

  submit(): void {
    if (this.form.invalid || this.submitting()) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const { contactMethod, ...request } = this.form.getRawValue();
    // The API keeps one free-text contact, so the channel goes in front: "WhatsApp: +373…".
    request.contact = `${this.t().contact.contactMethods[contactMethod]}: ${request.contact.trim()}`;
    // A design request with no service picked is still marked as design.
    if (this.variant() === 'design' && !request.projectType) request.projectType = this.t().design.requestPrefix;

    this.sendFailed.set(false);
    this.contactService.send(request).subscribe({
      next: () => {
        this.submitting.set(false);
        this.submitted.set(true);
        this.analytics.reachGoal('contact_form_submit');
        this.form.reset();
      },
      // Without this the button stayed on "Sending…" forever and the visitor never knew
      // the request was lost (rate limit, network, API down). Keep what they typed.
      error: () => {
        this.submitting.set(false);
        this.sendFailed.set(true);
      },
    });
  }
}
