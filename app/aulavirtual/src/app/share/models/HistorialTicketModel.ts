import { ImagenTicketModel } from "./ImagenesTicketModel"
import { TicketModel } from "./TicketModel"
import { UsuarioModel } from "./UsuarioModel"

export interface HistorialTicketModel {
  id: Number
  id_ticket: Number
  estado: String
  fecha_cambio: Date
  id_responsable: Number
  observaciones: String
  ticket: TicketModel
  responsable: UsuarioModel
  imagenes: ImagenTicketModel
}