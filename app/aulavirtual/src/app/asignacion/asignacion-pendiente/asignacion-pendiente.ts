import { Component, signal } from '@angular/core';
import { AsignacionModel } from '../../share/models/AsignacionesModel';
import { AsignacionService } from '../../share/services/api/asignacion.service';
import { Router } from '@angular/router';

type DiaSemana =
  | 'lunes'
  | 'martes'
  | 'miércoles'
  | 'jueves'
  | 'viernes'
  | 'sábado'
  | 'domingo';

@Component({
  selector: 'app-asignacion-index',
  standalone: false,
  templateUrl: './asignacion-pendiente.html',
  styleUrl: './asignacion-pendiente.css',
})
export class AsignacionPendiente {

  datos = signal<AsignacionModel[]>([]);

  diasSemana: DiaSemana[] = [
    'lunes','martes','miércoles','jueves','viernes','sábado','domingo'
  ];

  semanaPendientes = signal<Record<DiaSemana, AsignacionModel[]>>({
    lunes: [],
    martes: [],
    miércoles: [],
    jueves: [],
    viernes: [],
    sábado: [],
    domingo: [],
  });

  constructor(
    private vjService: AsignacionService,
    private router: Router
  ) {
    this.listTickets();
  }

  listTickets() {
    this.vjService.get().subscribe((respuesta: AsignacionModel[]) => {

      const datosConvertidos = respuesta.map(a => ({
        ...a,
        fecha_asignacion: new Date(a.fecha_asignacion)
      }));

      const soloPendientes = datosConvertidos.filter(
        a => a.ticket?.estado === 'Asignado'
      );

      this.datos.set(soloPendientes);
      this.organizarPendientes(soloPendientes);
    });
  }

  organizarPendientes(asignaciones: AsignacionModel[]) {

    const dias: DiaSemana[] = [
      'domingo','lunes','martes','miércoles','jueves','viernes','sábado'
    ];

    const semana: Record<DiaSemana, AsignacionModel[]> = {
      lunes: [],
      martes: [],
      miércoles: [],
      jueves: [],
      viernes: [],
      sábado: [],
      domingo: [],
    };

    asignaciones.forEach(a => {
      const fecha = new Date(a.fecha_asignacion);
      const nombreDia = dias[fecha.getDay()];
      semana[nombreDia].push(a);
    });

    this.semanaPendientes.set(semana);
  }

  getPendientesDia(dia: DiaSemana): AsignacionModel[] {
    return this.semanaPendientes()[dia];
  }
}
