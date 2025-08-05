import { Injectable, signal, WritableSignal } from '@angular/core';

import { BookDescription } from '@models/main.interfaces';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private _books: WritableSignal<BookDescription[]> = signal<BookDescription[]>([]);
  public readonly booksSignal = this._books.asReadonly();

  private _searchQuery: WritableSignal<string> = signal<string>('');
  public readonly searchQuerySignal = this._searchQuery.asReadonly();

  public set books(booksList: BookDescription[]) {
    this._books.set(booksList);
  }

  public set searchQuery(query: string) {
    this._searchQuery.set(query);
  }
}
