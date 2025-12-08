import { Component, inject, OnInit } from '@angular/core';
import { NotificacionService } from '../../share/services/api/notificacion.service';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../share/services/app/authentication.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  private authService = inject(AuthenticationService);
  readonly isAuthenticated = this.authService.authenticated;
  get usuario(){
    return this.authService.usuario();
  }
  
  cantidadNotificaciones = 0;
  
  constructor(
    private vjService: NotificacionService,
    private router: Router
  ) {
  }

  ngOnInit() {
    this.listarNotificacionesUsuario();

    // Opcional: refrescar cada 5 segundos
    setInterval(() => {
      this.listarNotificacionesUsuario();
    }, 5000);
  }

  listarNotificacionesUsuario() {
    const user = this.authService.usuario();
    this.vjService.get().subscribe((respuesta: any[]) => {

    const noLeidas = respuesta.filter(n =>
      n.id_destinatario === user?.id &&
      n.estado === 'No Leida'
    );

    this.cantidadNotificaciones = noLeidas.length;

  });
}

  login = () => this.router.navigate(['/login']);
  logout = () => this.authService.logout();
  historial = () => this.router.navigate(['/historialticket']);

}
