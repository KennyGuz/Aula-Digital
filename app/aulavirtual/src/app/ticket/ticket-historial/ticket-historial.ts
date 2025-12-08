import { Component, inject, signal } from '@angular/core';
import { TicketModel } from '../../share/models/TicketModel';
import { TicketService } from '../../share/services/api/ticket.service';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../share/services/app/authentication.service';
import { HistorialTicketModel } from '../../share/models/HistorialTicketModel';
import { HistorialTicketService } from '../../share/services/api/historialtocket.service';

@Component({
  selector: 'app-ticket-historial',
  standalone: false,
  templateUrl: './ticket-historial.html',
  styleUrl: './ticket-historial.css',
})
export class TicketHistorial {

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
}
