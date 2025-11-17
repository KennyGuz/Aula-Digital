import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { CategoriaEspecialidadModel } from '../../models/CategoriaEspecialidadModel';

@Injectable({
    providedIn: 'root',
})
export class CategoriaEspecialidadService {
    private apiUrl = "http://localhost:3000/" + environment.endPointCategoriaEspecialidad;

    constructor(private http: HttpClient) { }

    // Obtener todas las relaciones
    getAll() {
        return this.http.get<CategoriaEspecialidadModel[]>(this.apiUrl);
    }

    // Crear relación Categoria - Especialidad
    create(data: { id_categoria: number; id_especialidad: number }) {
        return this.http.post(this.apiUrl, data);
    }

    // Eliminar relación (composite key)

    deleteByCategoria(id_categoria: number) {
        return this.http.delete(`${this.apiUrl}/categoria/${id_categoria}`);
    }

}
