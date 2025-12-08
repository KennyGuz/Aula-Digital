import { Component, inject, signal } from '@angular/core';
import { NotificacionModel } from '../../share/models/Notificacion';
import { NotificacionService } from '../../share/services/api/notificacion.service';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../share/services/app/authentication.service';

@Component({
  selector: 'app-notificacion-index',
  standalone: false,
  templateUrl: './notificacion-index.html',
  styleUrl: './notificacion-index.css',
})
export class NotificacionIndex {
  datos = signal<NotificacionModel[]>([]);
  private authService = inject(AuthenticationService);
  readonly isAuthenticated = this.authService.authenticated;
  get usuario(){
    return this.authService.usuario();
  }

  constructor(private vjService: NotificacionService, private router: Router) {
    this.listNotificaciones();
  }

  listNotificaciones() {
    this.vjService.get().subscribe((respuesta: NotificacionModel[]) => {
      console.log(respuesta);
      const user = this.authService.usuario();
      var list = respuesta.filter(n => n.id_destinatario === user?.id);
      this.datos.set(list);
    });
  }

  detalle(id: number) {
  this.vjService.marcarComoLeido(id).subscribe({
    next: () => {

      const lista = this.datos().map(n => {
        if (n.id === id) n.estado = "Leido";
        return n;
      });

      this.datos.set(lista);
      this.router.navigate(['/notificacion', id]);
    },
    error: (err : any)  => {
      console.error("Error marcando como leída:", err);
    }
  });
}


}
