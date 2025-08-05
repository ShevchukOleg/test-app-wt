import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { BookDescription } from '@models/main.interfaces';

import { MainHttpService } from '../services/http/main-http.service';

export const booksLoaderResolver: ResolveFn<BookDescription[]> = () => {
  const mainHttp = inject(MainHttpService);

  return mainHttp.getBooksList();
};
