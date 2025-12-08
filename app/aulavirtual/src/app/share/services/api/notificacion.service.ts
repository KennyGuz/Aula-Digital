import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseAPI } from './base-api';
import { environment } from '../../../../environments/environment.development';
import { NotificacionModel } from '../../models/Notificacion';

@Injectable({
  providedIn: 'root',
})
export class NotificacionService extends BaseAPI<NotificacionModel> {
  constructor(httpClient: HttpClient) {
    super(httpClient, environment.endPointNotificacion);
  }

  marcarComoLeido(id: number) {
  return (this as any).http.patch(
    `${this.urlAPI}/notificacion/${id}/leido`,
    {}
  );
}

}
