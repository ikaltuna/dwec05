import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { ConfigFormComponent } from './config-form/config-form.component';
import { JuegoComponent } from './juego/juego.component';

@NgModule({
  declarations: [AppComponent, ConfigFormComponent, JuegoComponent],
  imports: [BrowserModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
