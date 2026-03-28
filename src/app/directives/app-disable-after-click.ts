import { Directive } from '@angular/core';
import { ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appAppDisableAfterClick]',
})
export class AppDisableAfterClick {
  private originalText: string = '';
  constructor(private el: ElementRef, private render2: Renderer2) {}

  @HostListener('click') 
  onClick() {
    this.originalText = this.el.nativeElement.innerText;
    this.render2.setProperty(this.el.nativeElement, 'disabled', true);
    this.render2.setProperty(this.el.nativeElement, 'innerText', 'Processing...');

    setTimeout(() => {
      this.render2.setProperty(this.el.nativeElement, 'disabled', false);
      this.render2.setProperty(this.el.nativeElement, 'innerText', this.originalText);
    }, 3000);
  }
}
