import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPI } from "./base-api";
import { CategoriaModel } from "../../models/CategoriaModel";
import { environment } from "../../../../environments/environment.development";
import { EspecialidadModel } from "../../models/EspecialidadModel";

@Injectable({
  providedIn: 'root'
})
export class EspecialidadService extends BaseAPI<EspecialidadModel> {

    constructor(httpClient: HttpClient) { 
        super(
          httpClient,
          environment.endPointEspecialidad);
      }
}