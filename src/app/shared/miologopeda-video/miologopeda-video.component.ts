import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'app-miologopeda-video',
  standalone: true,
  imports: [TranslocoModule],
  template: `
    <video #player controls playsinline preload="none" width="1080" height="1920"
           [attr.aria-label]="'productPage.video' | transloco"
           poster="assets/products/logopeda-assist/poster.jpg">
      <source src="assets/products/logopeda-assist/miologopeda.mp4" type="video/mp4">
      <track kind="captions" src="assets/products/logopeda-assist/miologopeda.pl.vtt" srclang="pl" label="Polski">
      <track kind="subtitles" src="assets/products/logopeda-assist/miologopeda.en.vtt" srclang="en"
             label="English" [default]="lang === 'en'">
      <track kind="subtitles" src="assets/products/logopeda-assist/miologopeda.de.vtt" srclang="de"
             label="Deutsch" [default]="lang === 'de'">
      <a href="assets/products/logopeda-assist/miologopeda.mp4">{{ 'productPage.download' | transloco }}</a>
    </video>
  `,
  styles: [`
    :host, video { display: block; width: 100%; aspect-ratio: 9/16; }
    video { height: auto; border-radius: 16px; background: #16142a; }
    :host { container-type: inline-size; }
    video::cue { font-size: 4.2cqw; }
  `],
})
export class MiologopedaVideoComponent {
  @ViewChild('player') private player!: ElementRef<HTMLVideoElement>;
  readonly lang = inject(TranslocoService).getActiveLang();

  play() {
    // Native controls stay available if the browser blocks playback.
    this.player.nativeElement.play().catch(() => {});
  }

  pause() {
    this.player.nativeElement.pause();
  }
}
