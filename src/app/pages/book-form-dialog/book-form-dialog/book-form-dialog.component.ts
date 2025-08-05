import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ImageUploaderComponent } from '@shared-components/image-uploader/image-uploader/image-uploader.component';

import { BookDialogData, BookForm } from '@models/main.interfaces';

@Component({
  selector: 'app-book-form-dialog',
  imports: [
    MatDialogModule,
    ImageUploaderComponent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatDialogContent,
    MatDialogActions,
  ],
  templateUrl: './book-form-dialog.component.html',
  styleUrl: './book-form-dialog.component.scss',
})
export class BookFormDialogComponent {
  public headerTitle;
  public isEditMode;
  public fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<BookFormDialogComponent>);
  public readonly data = inject<BookDialogData>(MAT_DIALOG_DATA);
  public bookForm: FormGroup<BookForm> = this.fb.group({
    id: [this.data.book?.id || Math.floor((Math.random() + 0.025) * 1000).toString()],
    title: [this.data.book?.title || '', Validators.required],
    author: [this.data.book?.author || '', Validators.required],
    publication_date: [this.data.book?.publication_date || '', Validators.required],
    publishing_house: [this.data.book?.publishing_house || ''],
    language: [this.data.book?.language || ''],
    description_header: [this.data.book?.description_header || ''],
    description_body: [this.data.book?.description_body || '', Validators.required],
    image: [this.data.book?.image || ''],
    categories: [this.data.book?.categories || ''],
    price: [this.data.book?.price || 0, [Validators.required, Validators.min(0)]],
    available: [this.data.book?.available || false],
    buyLink: [this.data.book?.buyLink || 'https://bookshop.org/p/books/the-eyre-affair-jasper-fforde/286133?aid=87753&ean=9780142001806&listref=humorous-who-dunnits'],
  });

  constructor() {
    this.isEditMode = this.data.isEditMode;
    this.headerTitle = this.data.isEditMode ? 'Edit the book' : 'Create a new book record';
  }

  public onSave(): void {
    if(this.bookForm.valid) {
      this.dialogRef.close(this.bookForm.value);
    }
  }

  public closeDialog(): void {
    this.dialogRef.close();
  }

  public get saveRestricted(): boolean {
    return !(this.bookForm.dirty && this.bookForm.valid);
  }
}
