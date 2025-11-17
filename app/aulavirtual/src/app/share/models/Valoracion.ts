import { TicketModel } from "./TicketModel"

export interface ValoracionModel {
  id: number
  id_ticket: number
  puntaje: number
  comentario: string
  fecha: Date
  ticket: TicketModel
}