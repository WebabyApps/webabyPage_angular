import { afterNextRender, Directive, inject, Injectable, input, signal } from '@angular/core';

type Cue = 'tap' | 'pop' | 'chime';
const preferenceKey = 'webaby.uiSounds';

@Injectable({ providedIn: 'root' })
export class UiSoundService {
  private readonly active = signal(true);
  readonly enabled = this.active.asReadonly();
  private readonly clips = new Map<Cue, HTMLAudioElement>();

  constructor() {
    afterNextRender(() => {
      try {
        this.active.set(localStorage.getItem(preferenceKey) !== 'off');
      } catch {
        // Storage can be disabled. Keep the setting for this visit.
      }
    });
  }

  toggle() {
    this.active.update(enabled => !enabled);
    try {
      localStorage.setItem(preferenceKey, this.enabled() ? 'on' : 'off');
    } catch {
      // The in-memory preference still works.
    }
    if (this.enabled()) this.play('chime');
    else this.clips.forEach(clip => clip.pause());
  }

  play(cue: Cue) {
    if (!this.enabled() || typeof Audio === 'undefined') return;
    let clip = this.clips.get(cue);
    if (!clip) {
      clip = new Audio('assets/sounds/' + cue + '.mp3');
      this.clips.set(cue, clip);
    }
    clip.currentTime = 0;
    void clip.play().catch(() => { /* Playback is optional. */ });
  }
}

@Directive({
  selector: '[uiSound]',
  host: { '(click)': 'sounds.play(uiSound())' },
})
export class UiSoundDirective {
  readonly uiSound = input.required<Cue>();
  readonly sounds = inject(UiSoundService);
}
