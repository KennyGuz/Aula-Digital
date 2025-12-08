import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPI } from "./base-api";
import { CategoriaModel } from "../../models/CategoriaModel";
import { environment } from "../../../../environments/environment.development";
import { EtiquetaModel } from "../../models/EtiquetaModel";
import { HistorialTicketModel } from "../../models/HistorialTicketModel";

@Injectable({
  providedIn: 'root'
})
export class HistorialTicketService extends BaseAPI<HistorialTicketModel> {

    constructor(httpClient: HttpClient) { 
        super(
          httpClient,
          environment.endPointHistorialTicket);
      }
}