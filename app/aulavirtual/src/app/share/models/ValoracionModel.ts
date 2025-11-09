import { NumericLiteral } from "typescript"
import { TicketModel } from "./TicketModel"

export interface Valoracion {
  id: NumericLiteral
  id_ticket: Number
  puntaje: Number
  comentario: String
  fecha: Date
  ticket: TicketModel
}