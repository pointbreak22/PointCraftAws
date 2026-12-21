import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { Icon } from '../icon/icon';
import { LOCALE_OPTIONS } from '../../shared/locale-options';
import { hasRomanian, localizePath, stripLocale } from '../../shared/locale-path';
import { LocaleStore } from '../../stores/locale.store';
import { ThemeStore } from '../../stores/theme.store';

@Component({
  selector: 'app-site-header',
  imports: [Icon, NgOptimizedImage, RouterLink],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  private readonly themeStore = inject(ThemeStore);
  private readonly localeStore = inject(LocaleStore);
  private readonly router = inject(Router);

  protected readonly theme = this.themeStore.theme;
  protected readonly locale = this.localeStore.locale;
  protected readonly t = this.localeStore.t;
  protected readonly home = this.localeStore.home;
  protected readonly prefix = this.localeStore.prefix;
  protected readonly contentPrefix = this.localeStore.contentPrefix;
  protected readonly mobileMenuOpen = signal(false);

  /** Which part of the site this page belongs to: development (default) or design. They share no links. */
  readonly section = input<'dev' | 'design'>('dev');
  protected readonly isDesign = computed(() => this.section() === 'design');
  /** Where the logo, section links and the contact button point: the dev home or the /design page. */
  protected readonly sectionHome = computed(() => (this.isDesign() ? this.prefix() + '/design' : this.home()));

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  // Each language option links to the same page in the other locale. The blog and case studies
  // have no Romanian version, so there RO leads to the Romanian home page.
  protected readonly localeLinks = computed(() => {
    const path = stripLocale(this.url());
    return LOCALE_OPTIONS.map((option) => ({
      ...option,
      href: localizePath(option.id === 'ro' && !hasRomanian(path) ? '/' : path, option.id),
    }));
  });

  private readonly devLinks = [
    { fragment: 'services', key: 'services' as const },
    { fragment: 'cases', key: 'cases' as const },
    { fragment: 'stack', key: 'stack' as const },
    { fragment: 'faq', key: 'faq' as const },
  ];

  protected readonly navLinks = computed(() => {
    const t = this.t();
    if (this.isDesign()) {
      return [
        { fragment: 'services', label: t.design.navServices },
        { fragment: 'portfolio', label: t.design.navPortfolio },
        { fragment: 'process', label: t.design.navProcess },
        { fragment: 'faq', label: t.design.navFaq },
      ];
    }
    return this.devLinks.map((link) => ({ fragment: link.fragment, label: t.nav[link.key] }));
  });

  toggleTheme(): void {
    this.themeStore.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
