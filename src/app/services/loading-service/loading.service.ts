import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private _loadingCount = signal(0);
  public readonly isLoading = computed(() => this._loadingCount() > 0);

  public loadingInitiated() {
    this._loadingCount.update(count => ++count);
  }

  public loadingFinished() {
    this._loadingCount.update(count => Math.max(count - 1, 0));
  }
}
