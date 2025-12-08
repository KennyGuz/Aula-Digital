import { Component, inject, signal } from '@angular/core';
import { AuthenticationService } from '../../share/services/app/authentication.service';
import { HistorialTicketModel } from '../../share/models/HistorialTicketModel';
import { HistorialTicketService } from '../../share/services/api/historialtocket.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-historial-ticket-index',
  standalone: false,
  templateUrl: './historial-ticket-index.html',
  styleUrl: './historial-ticket-index.css',
})
export class HistorialTicketIndex {
  private authService = inject(AuthenticationService);
  readonly isAuthenticated = this.authService.authenticated;
  get usuario(){
    return this.authService.usuario();
  }
  datos = signal<HistorialTicketModel[]>([]);

  constructor(private vjService: HistorialTicketService, private router: Router) {
    this.listTickets();
  }

  listTickets() {
    this.vjService.get().subscribe((respuesta: HistorialTicketModel[]) => {
      const usuario = this.authService.usuario();
      var list = respuesta.filter(t => t.id_responsable === usuario?.id); 
      this.datos.set(list);
    });
  }

  goBack() {
    this.router.navigate(['/inicio']);
  }
  verDetalle(idTicket: number) {
  this.router.navigate(['/historialticket/', idTicket]);
}

}
