import { Component, EventEmitter, Output } from '@angular/core';
import { Configuracion } from '../models/configuracion';

@Component({
  selector: 'app-config-form',
  templateUrl: './config-form.component.html',
  styleUrls: ['./config-form.component.css'],
})
export class ConfigFormComponent {
  @Output() configCompletada = new EventEmitter<Configuracion>();

  nombre: string = '';
  apellido: string = '';
  rangoMaximo: number | null = null;
  intentosMaximos: number | null = null;

  feedbackNombre: string = '';
  feedbackApellido: string = '';
  feedbackRango: string = '';
  feedbackIntentos: string = '';

  esNombreValido = false;
  esApellidoValido = false;
  esRangoValido = false;
  esIntentosValido = false;

  configValida = false;

  validarFormulario(): void {
    this.esNombreValido = this.nombre.trim().length > 0;
    this.feedbackNombre = this.esNombreValido
      ? '✅'
      : 'El nombre no puede estar vacío';

    this.esApellidoValido = this.apellido.trim().length > 0;
    this.feedbackApellido = this.esApellidoValido
      ? '✅'
      : 'El apellido no puede estar vacío';

    const rango = this.rangoMaximo ?? 0;
    this.esRangoValido = rango >= 4;
    this.feedbackRango = this.esRangoValido
      ? '✅'
      : 'El rango mínimo debe ser 4';

    const intentos = this.intentosMaximos ?? 0;
    this.esIntentosValido = intentos > 0;
    this.feedbackIntentos = this.esIntentosValido
      ? '✅'
      : 'Debe haber al menos 1 intento';

    this.configValida =
      this.esNombreValido &&
      this.esApellidoValido &&
      this.esRangoValido &&
      this.esIntentosValido;
  }

  enviarConfiguracion() {
    if (!this.configValida) return;

    const config: Configuracion = {
      nombre: this.nombre.trim(),
      apellido: this.apellido.trim(),
      rangoMaximo: this.rangoMaximo as number,
      intentosMaximos: this.intentosMaximos as number,
    };

    this.configCompletada.emit(config);
  }
}
