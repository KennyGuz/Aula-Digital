import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class TecnicoEspecialidadService {
  private apiUrl = 'http://localhost:3000/' + environment.endPointTecnicoEspecialidad;

  constructor(private http: HttpClient) {}

  create(id_tecnico: number, id_especialidad: number) {
    return this.http.post(this.apiUrl, {
      id_tecnico,
      id_especialidad,
    });
  }

  deleteByTecnico(id_tecnico: number) {
    return this.http.delete(`${this.apiUrl}/tecnico/${id_tecnico}`);
  }
}
