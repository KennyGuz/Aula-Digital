import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPI } from "./base-api";
import { CategoriaModel } from "../../models/CategoriaModel";
import { environment } from "../../../../environments/environment.development";
import { AsignacionModel } from "../../models/AsignacionesModel";

@Injectable({
  providedIn: 'root'
})
export class AsignacionService extends BaseAPI<AsignacionModel> {

    constructor(httpClient: HttpClient) { 
        super(
          httpClient,
          environment.endPointAsignacion);
      }

    autoAssignAll() {
    const http = (this as any).http;
    return http.post(
      `${this.urlAPI}/${environment.endPointAsignacion}/autotriage`,
      {}
    );
  }

  cambiarEstadoAsignacion(idAsignacion: number, estado: string) {
    const http = (this as any).http;
  return http.patch(
    `${this.urlAPI}/asignacion/${idAsignacion}/estado`,
    { estado }
  );
}

      
}