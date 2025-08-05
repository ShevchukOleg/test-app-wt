import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { BookDescription } from '@models/main.interfaces';
import { BookPreviewComponent } from '@pages/book-preview/book-preview.component';

import { DataService } from '../../services/data-service/data.service';

@Component({
  selector: 'app-book-list',
  imports: [BookPreviewComponent],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent {
  public route = inject(ActivatedRoute);
  public dataService = inject(DataService);
  public booksList = this.dataService.booksSignal;

  public filteredBooks = computed(() => {
    const query = this.dataService.searchQuerySignal().toLowerCase().trim();
    const books = this.booksList();

    if(!query) {
      return books;
    }

    return books.filter(book =>
      this.matchesSearchQuery(book, query)
    );
  });

  private matchesSearchQuery(book: BookDescription, query: string): boolean {
    const searchableFields = [
      book.title,
      book.subtitle,
      book.author,
      book.categories,
    ];

    return searchableFields.some(field =>
      field?.toLowerCase().includes(query)
    );
  }
}
