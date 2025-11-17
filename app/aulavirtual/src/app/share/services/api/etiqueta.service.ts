import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPI } from "./base-api";
import { CategoriaModel } from "../../models/CategoriaModel";
import { environment } from "../../../../environments/environment.development";
import { EtiquetaModel } from "../../models/EtiquetaModel";

@Injectable({
  providedIn: 'root'
})
export class EtiquetaService extends BaseAPI<EtiquetaModel> {

    constructor(httpClient: HttpClient) { 
        super(
          httpClient,
          environment.endPointEtiqueta);
      }
}