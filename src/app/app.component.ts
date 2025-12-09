import { Component } from '@angular/core';
import { Configuracion } from './models/configuracion';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'juego-aleatorio-refactor';

  configuracion?: Configuracion;
  juegoIniciado = false;

  onConfigCompletada(config: Configuracion) {
    this.configuracion = config;
    this.juegoIniciado = true;
  }

  onReiniciar() {
    this.juegoIniciado = false;
    this.configuracion = undefined;
  }
}
