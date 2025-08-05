import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BaseConfigService {
  private _baseUrl: WritableSignal<string | null> = signal<string | null>(null);
  public readonly baseUrlSignal = this._baseUrl.asReadonly();

  public set baseUrl(url: string | null) {
    this._baseUrl.set(url);
  }
}
