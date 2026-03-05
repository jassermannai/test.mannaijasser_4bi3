import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AteliermannaijasserListComponent } from './ateliermannaijasser-list/ateliermannaijasser-list.component';
import { AteliermannaijasserAddComponent } from './ateliermannaijasser-add/ateliermannaijasser-add.component';
import { AteliermannaijasserEditComponent } from './ateliermannaijasser-edit/ateliermannaijasser-edit.component';
import { AteliermannaijasserDetailsComponent } from './ateliermannaijasser-details/ateliermannaijasser-details.component';

@NgModule({
  declarations: [
    AppComponent,
    AteliermannaijasserListComponent,
    AteliermannaijasserAddComponent,
    AteliermannaijasserEditComponent,
    AteliermannaijasserDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
