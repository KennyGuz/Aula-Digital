import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseAPI } from "./base-api";
import { environment } from "../../../../environments/environment.development";
import { TicketModel } from "../../models/TicketModel";
import { ImagenTicketModel } from "../../models/ImagenesTicketModel";

@Injectable({
  providedIn: 'root'
})
export class imagenTicketService extends BaseAPI<ImagenTicketModel> {

    constructor(httpClient: HttpClient) { 
        super(
            httpClient,
            environment.endPointTicket);
      }
}