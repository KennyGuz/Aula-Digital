import { Component, signal } from '@angular/core';
import { AsignacionModel } from '../../share/models/AsignacionesModel';
import { AsignacionService } from '../../share/services/api/asignacion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-asignacion-index',
  standalone: false,
  templateUrl: './asignacion-index.html',
  styleUrl: './asignacion-index.css',
})
export class AsignacionIndex {

  datos = signal<AsignacionModel[]>([]);
  semana = signal<Record<string, AsignacionModel[]>>({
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

      this.datos.set(datosConvertidos);
      this.organizarPorSemana(datosConvertidos);
    });
  }

organizarPorSemana(asignaciones: AsignacionModel[]) {

  const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] as const;

  const semana: Record<typeof dias[number], AsignacionModel[]> = {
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

  this.semana.set(semana);
}

//Poner el ticket en proceso
cambiarEstado(a: AsignacionModel) {

  console.log("Asignación seleccionada:", a);

  const idAsignacion = a.id;

  console.log("ID Asignación:", idAsignacion);

  const nuevoEstado = { estado: "En Proceso" };

  console.log("Nuevo estado a enviar:", nuevoEstado);

  this.vjService.cambiarEstadoAsignacion(idAsignacion, "En Proceso")
    .subscribe({
      next: (resp: any) => {
        console.log("Respuesta del backend:", resp);

        // ✅ Actualiza en pantalla sin recargar
        a.ticket.estado = "En Proceso";
        this.semana.set({ ...this.semana() });
      },
      error: (err: any) => {
        console.error("Error al cambiar el estado del ticket:", err);
      }
    });
}

//Poner el ticket en cerrrado
cerrarTicket(a: AsignacionModel) {

  console.log("Cerrando ticket:", a);

  const idAsignacion = a.id;
  console.log("ID Asignación:", idAsignacion);

  const nuevoEstado = { estado: "Cancelado" };
  console.log("Nuevo estado a enviar:", nuevoEstado);

  this.vjService.cambiarEstadoAsignacion(idAsignacion, "Cancelado")
    .subscribe({
      next: (resp: any) => {
        console.log("Respuesta del backend:", resp);

        // ✅ Actualiza en pantalla sin recargar
        a.ticket.estado = "Cancelado";
        this.semana.set({ ...this.semana() });
      },
      error: (err: any) => {
        console.error("Error al cerrar el ticket:", err);
      }
    });
}


}
