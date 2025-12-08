import { ImagenTicketModel } from "./ImagenesTicketModel"
import { TicketModel } from "./TicketModel"
import { UsuarioModel } from "./UsuarioModel"

export interface HistorialTicketModel {
  id: number
  id_ticket: number
  estado: String
  fecha_cambio: Date
  id_responsable: number
  observaciones: String
  ticket: TicketModel
  responsable: UsuarioModel
  imagenes: ImagenTicketModel
}