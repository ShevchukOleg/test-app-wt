import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { filter, switchMap } from 'rxjs';

import { BookDescription } from '@models/main.interfaces';
import { BookDetailsComponent } from '@pages/book-details/book-details/book-details.component';
import { BookFormDialogComponent } from '@pages/book-form-dialog/book-form-dialog/book-form-dialog.component';

import { SanitizePipe } from '../../pipes/sanitize/sanitize.pipe';
import { MainHttpService } from '../../services/http/main-http.service';

@Component({
  selector: 'app-book-preview',
  imports: [MatButtonModule, MatDialogModule, SanitizePipe],
  templateUrl: './book-preview.component.html',
  styleUrl: './book-preview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookPreviewComponent {
  public bookDescription = input<BookDescription | null>(null);
  public httpService = inject(MainHttpService);
  private dialog = inject(MatDialog);

  public deleteBook() {
    const id = this.bookDescription()?.id;

    if(id) {
      this.httpService.deleteBook(id).subscribe();
    }
  }

  public openBookDetails(): void {
    this.dialog.open(BookDetailsComponent, {
      width: '95vw',
      maxHeight: '750px',
      autoFocus: false,
      enterAnimationDuration: 300,
      exitAnimationDuration: 250,
      data: this.bookDescription(),
    });
  }

  public openEditBookDialog(): void {
    const dialogRef = this.dialog.open(BookFormDialogComponent, {
      width: '95vw',
      maxHeight: '750px',
      autoFocus: false,
      enterAnimationDuration: 300,
      exitAnimationDuration: 250,
      data: { isEditMode: true, book: this.bookDescription() },
    });

    dialogRef.afterClosed().pipe(
      filter((result: BookDescription) => {
        return result && !!result?.title;
      }),
      switchMap((updatedBook) => {
        return this.httpService.updateBook(updatedBook);
      }),
      switchMap(() => {
        return this.httpService.getBooksList();
      })
    ).subscribe({
      next: () => {
        return 'ok';
      },
      error: (err: unknown) => console.warn(err),
    });
  }
}
