import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Pipe({
  name: 'sanitize',
})
export class SanitizePipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  public transform(value: string | null | undefined): SafeResourceUrl | null {
    if(!value) return null;

    return this.sanitizer.bypassSecurityTrustResourceUrl(value);
  }
}
