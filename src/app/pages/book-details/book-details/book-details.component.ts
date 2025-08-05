import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

import { BookDescription } from '@models/main.interfaces';

@Component({
  selector: 'app-book-details',
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookDetailsComponent {
  public readonly data = inject<BookDescription>(MAT_DIALOG_DATA);
}
