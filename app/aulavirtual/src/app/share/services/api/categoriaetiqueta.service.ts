import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { CategoriaEspecialidadModel } from '../../models/CategoriaEspecialidadModel';
import { CategoriaEtiquetaModel } from '../../models/CategoriaEtiquetaModel';

@Injectable({
    providedIn: 'root',
})
export class CategoriaEtiquetaService {
    private apiUrl = "http://localhost:3000/" + environment.endPointCategoriaEtiqueta;

    constructor(private http: HttpClient) { }

    // Obtener todas las relaciones
    getAll() {
        return this.http.get<CategoriaEtiquetaModel[]>(this.apiUrl);
    }

    // Crear relación Categoria - Especialidad
    create(data: { id_categoria: number; id_etiqueta: number }) {
        return this.http.post(this.apiUrl, data);
    }

    // Eliminar a travez de el id de la categoria
    deleteByCategoria(id_categoria: number) {
        return this.http.delete(`${this.apiUrl}/categoria/${id_categoria}`);
    }

}
