import { enableProdMode, importProvidersFrom } from '@angular/core';
import { environment } from './environments/environment';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app/app-routing.module';
import { AppComponent } from './app/app.component';

import { HttpClientModule } from '@angular/common/http'; // ✅ FIXED
import { ReactiveFormsModule } from '@angular/forms';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      BrowserModule,
      AppRoutingModule,
      HttpClientModule,       
      ReactiveFormsModule
    ),
    provideAnimations()
  ]
}).catch((err) => console.error(err));
