import { Routes } from '@angular/router';

import { booksLoaderResolver } from './resolvers/books-loader.resolver';

export const routes: Routes = [
  {
    path: 'books-list',
    loadComponent: () => import('@pages/book-list/book-list.component').then(c => c.BookListComponent),
    resolve: { initialData: booksLoaderResolver },
  },
  { path: '', redirectTo: 'books-list', pathMatch: 'full' },
];
