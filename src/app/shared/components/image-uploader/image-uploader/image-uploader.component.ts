import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, forwardRef, inject, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-image-uploader',
  imports: [MatIcon],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ImageUploaderComponent),
      multi: true,
    },
  ],
  templateUrl: './image-uploader.component.html',
  styleUrl: './image-uploader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageUploaderComponent implements ControlValueAccessor {
  private cdr = inject(ChangeDetectorRef);
  public fileInput = viewChild<ElementRef>('fileInput');
  public value: string | null = null;
  public disabled = false;
  private onChange: (value: string | null) => void = () => {};
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  private onTouched: () => void = () => {};

  public onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];

    if(file) {
      const reader = new FileReader();

      reader.onload = () => {
        this.value = reader.result as string;
        this.cdr.markForCheck();
        this.onChange(this.value);
        this.onTouched();
      };

      reader.readAsDataURL(file);
    }
  }

  public removeImage(): void {
    this.value = null;
    this.onChange(this.value);
    this.onTouched();
  }

  public updateImage() {
    this.removeImage();

    this.fileInput()?.nativeElement.click();
  }

  public writeValue(value: string | null): void {
    this.value = value;
  }

  public registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
