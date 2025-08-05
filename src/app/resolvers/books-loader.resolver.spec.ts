import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { booksLoaderResolver } from './books-loader.resolver';

describe('booksLoaderResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => booksLoaderResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
