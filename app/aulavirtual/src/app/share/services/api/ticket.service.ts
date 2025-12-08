import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseAPI } from './base-api';
import { environment } from '../../../../environments/environment.development';
import { TicketModel } from '../../models/TicketModel';

@Injectable({
  providedIn: 'root',
})
export class TicketService extends BaseAPI<TicketModel> {
  constructor(httpClient: HttpClient) {
    super(httpClient, environment.endPointTicket);
  }

  resolverTicket(idTicket: number) {
    const http = (this as any).http;
    return http.patch(`${this.urlAPI}/ticket/${idTicket}/resolver`, {});
  }
}
