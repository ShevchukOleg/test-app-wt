import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding, withNavigationErrorHandler, withRouterConfig } from '@angular/router';
import { filter, tap } from 'rxjs';

import { BaseConfig } from '@models/main.interfaces';

import { routes } from './app.routes';
import { loadingInterceptor } from './interceptors/loading.interceptor';
import { provideMaterialConfig } from './material.provider';
import { BaseConfigService } from './services/base-config/base-config.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimationsAsync(),
    provideMaterialConfig(),
    provideHttpClient(withInterceptors([loadingInterceptor])),
    provideAppInitializer(() => {
      const baseService = inject(BaseConfigService);
      const http = inject(HttpClient);

      return http.get<BaseConfig>('base-config.json').pipe(filter(Boolean), tap(({ baseUrl }: BaseConfig) => {
        baseService.baseUrl = baseUrl;
      }));
    }),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withNavigationErrorHandler(e => console.log('NavigationError:', e)),
      withRouterConfig({ onSameUrlNavigation: 'reload', paramsInheritanceStrategy: 'always' })
    ),
  ],
};
