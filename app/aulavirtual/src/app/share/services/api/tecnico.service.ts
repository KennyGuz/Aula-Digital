import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { CategoriaEspecialidadModel } from '../../models/CategoriaEspecialidadModel';
import { TecnicoModel } from '../../models/TecnicoModel';

@Injectable({
    providedIn: 'root',
})
export class TecnicoService {
    private apiUrl = "http://localhost:3000/" + environment.endPointTecnico;

    constructor(private http: HttpClient) { }

    // Obtener todas las relaciones
    getAll() {
        return this.http.get<TecnicoModel[]>(this.apiUrl);
    }

    // Crear relación Categoria - Especialidad
    create(id_usuario: number) {
        return this.http.post(this.apiUrl, { id_usuario });
    }

    update(id_usuario: number) {
    return this.http.put(`${this.apiUrl}/${id_usuario}`, { id_usuario });
    }

    // Eliminar relación (composite key)

    deleteByUsuario(id_usuario: number) {
        return this.http.delete(`${this.apiUrl}/usuario/${id_usuario}`);
    }

}
