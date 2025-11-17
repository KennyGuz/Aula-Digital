import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPI } from "./base-api";
import { CategoriaModel } from "../../models/CategoriaModel";
import { environment } from "../../../../environments/environment.development";
import { AsignacionModel } from "../../models/AsignacionesModel";
import { AcuerdoNivelServicioModel } from "../../models/AcuerdoNivelServicioModel";

@Injectable({
  providedIn: 'root'
})
export class AcuerdoNivelServicioService extends BaseAPI<AcuerdoNivelServicioModel> {

    constructor(httpClient: HttpClient) { 
        super(
          httpClient,
          environment.endPointAcuerdoNivelServicio);
      }
}