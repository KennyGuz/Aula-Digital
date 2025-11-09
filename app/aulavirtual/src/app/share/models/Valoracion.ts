import { TicketModel } from "./TicketModel"

export interface ValoracionModel {
  id: Number
  id_ticket: Number
  puntaje: Number
  comentario: string
  fecha: Date
  ticket: TicketModel
}