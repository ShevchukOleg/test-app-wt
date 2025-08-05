import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, forkJoin, Observable, switchMap, tap } from 'rxjs';

import { BookDescription } from '@models/main.interfaces';
import { handleError } from '@utils/app-utils';

import { BaseConfigService } from '../base-config/base-config.service';
import { DataService } from '../data-service/data.service';

@Injectable({
  providedIn: 'root',
})
export class MainHttpService {
  public http = inject(HttpClient);
  private baseUrlSignal = inject(BaseConfigService).baseUrlSignal;
  public dataService = inject(DataService);

  public getBooksList(): Observable<BookDescription[]> {
    return this.http.get<BookDescription[]>(`${this.baseUrlSignal()}/books`).pipe(
      tap((books: BookDescription[]) => {
        if(Array.isArray(books)) this.dataService.books = books;
      }),
      catchError(handleError)
    );
  }

  public deleteBook(id: number | string): Observable<BookDescription[]> {
    return this.http.delete<BookDescription>(`${this.baseUrlSignal()}/books/${id}`).pipe(
      switchMap((deletedBook: BookDescription) => {
        if(deletedBook.title) {
          // TODO: confirmation popup
        }

        return this.getBooksList();
      }),
      catchError(handleError)
    );
  }

  public updateBook(bookData: BookDescription): Observable<BookDescription> {
    return this.http.patch<BookDescription>(`${this.baseUrlSignal()}/books/${bookData.id}`, bookData).pipe(catchError(handleError));
  }

  public setNewBooksList(bookList: BookDescription[]): Observable<object[]> {
    const requests = bookList.map(book =>
      this.http.post(`${this.baseUrlSignal()}/books`, book)
    );

    return forkJoin(requests);
  }

  public restoreDB() {
    return this.http.get<BookDescription[]>(`${this.baseUrlSignal()}/restore`).pipe(
      switchMap((bookList) => {
        return this.setNewBooksList(bookList);
      }),
      switchMap(() => {
        return this.getBooksList();
      }),
      catchError(handleError)
    );
  }

  public addNewBook(book: BookDescription): Observable<BookDescription> {
    return this.http.post<BookDescription>(`${this.baseUrlSignal()}/books`, book);
  }
}
