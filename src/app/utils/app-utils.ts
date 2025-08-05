import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';

export const handleError = (error: unknown) => {
  let errorMessage = 'An unexpected error occurred. Please try again later.';

  if(error instanceof HttpErrorResponse) {
    errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
  } else if(error instanceof Error) {
    errorMessage = error.message;
  }

  return throwError(() => new Error(errorMessage));
};
