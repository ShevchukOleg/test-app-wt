import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';

import { BookDescription } from '@models/main.interfaces';
import { BookFormDialogComponent } from '@pages/book-form-dialog/book-form-dialog/book-form-dialog.component';

import { DataService } from '../../services/data-service/data.service';
import { MainHttpService } from '../../services/http/main-http.service';

@Component({
  selector: 'app-header',
  imports: [
    MatButtonModule,
    MatMenuModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  public mainSubCategories = ['Recommendations', 'Choice Awards', 'Giveaways', 'New Releases', 'Explore'];
  public httpService = inject(MainHttpService);
  public dataService = inject(DataService);
  public booksList = this.dataService.booksSignal;
  private dialog = inject(MatDialog);
  public searchControl = new FormControl<string>('', { nonNullable: true });

  constructor() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed()
      ).subscribe({
        next: (value) => {
          this.dataService.searchQuery = value;
        },
        error: (err: unknown) => {
          console.warn(err);
        },
      });
  }

  public restoreDB() {
    this.httpService.restoreDB().subscribe();
  }

  public openCreateBookDialog(): void {
    const dialogRef = this.dialog.open(BookFormDialogComponent, {
      width: '95vw',
      maxHeight: '750px',
      autoFocus: false,
      enterAnimationDuration: 300,
      exitAnimationDuration: 250,
      data: { isEditMode: false },
    });

    dialogRef.afterClosed().pipe(
      filter((result: BookDescription) => {
        return result && !!result?.title;
      }),
      switchMap((result) => {
        return this.httpService.addNewBook(result);
      }),
      switchMap(() => {
        return this.httpService.getBooksList();
      })
    ).subscribe();
  }
}
