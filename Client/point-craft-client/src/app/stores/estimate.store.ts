import { Injectable, signal } from '@angular/core';

// Hands a project estimate from the calculator on /prices to the contact form on the landing page,
// so the visitor doesn't have to retype what they picked. Read once, then cleared.
@Injectable({ providedIn: 'root' })
export class EstimateStore {
  private readonly _draft = signal<{ projectType: string; message: string } | null>(null);

  setDraft(projectType: string, message: string): void {
    this._draft.set({ projectType, message });
  }

  takeDraft(): { projectType: string; message: string } | null {
    const draft = this._draft();
    this._draft.set(null);
    return draft;
  }
}
