import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Configuracion } from '../models/configuracion';

type TipoResultado =
  | 'ganado'
  | 'perdido'
  | 'caliente'
  | 'templado'
  | 'frio'
  | 'pasado'
  | null;

@Component({
  selector: 'app-juego',
  templateUrl: './juego.component.html',
  styleUrls: ['./juego.component.css'],
})
export class JuegoComponent implements OnInit {
  @Input() configuracion!: Configuracion;
  @Output() reiniciar = new EventEmitter<void>();

  numeroSecreto!: number;
  intentoActual: number | null = null;
  mensajeJuego: string = '';
  intentosRestantes: number = 0;
  tipoResultado: TipoResultado = null;

  ngOnInit(): void {
    this.numeroSecreto = Math.floor(
      Math.random() * this.configuracion.rangoMaximo
    );
    this.intentosRestantes = this.configuracion.intentosMaximos;
    this.mensajeJuego = `Ongi Etorri ${this.configuracion.nombre} ${this.configuracion.apellido}. ¡Empieza el reto!`;
  }

  enviarIntento(): void {
    if (this.intentoActual === null || this.intentosRestantes <= 0) return;

    const intento = this.intentoActual;
    const secreto = this.numeroSecreto;

    this.intentosRestantes--;

    if (intento === secreto) {
      this.tipoResultado = 'ganado';
      const usados =
        this.configuracion.intentosMaximos - this.intentosRestantes;
      this.mensajeJuego = `🎉 ¡Has Ganado! El número era ${secreto}. Lo has conseguido en ${usados} intento(s).`;
      return;
    }

    if (intento > secreto) {
      this.tipoResultado = 'pasado';
      this.mensajeJuego = '😬 Te pasaste, prueba con un número más pequeño.';
    } else {
      const diferencia = secreto - intento;

      if (diferencia === 1) {
        this.tipoResultado = 'caliente';
        this.mensajeJuego = '🔥 ¡Caliente! Estás a 1 de acertar.';
      } else if (diferencia === 2) {
        this.tipoResultado = 'templado';
        this.mensajeJuego = '🌡️ Templado, cada vez más cerca.';
      } else {
        this.tipoResultado = 'frio';
        this.mensajeJuego = '❄️ Frío, estás todavía lejos.';
      }
    }

    if (this.intentosRestantes === 0 && intento !== secreto) {
      this.tipoResultado = 'perdido';
      this.mensajeJuego += ` | 😢 Has perdido. El número correcto era ${secreto}.`;
    }
  }

  jugarDeNuevo() {
    this.reiniciar.emit();
  }
}
