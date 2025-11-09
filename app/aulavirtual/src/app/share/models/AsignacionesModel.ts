import { NumericLiteral } from "typescript"
import { TicketModel } from "./TicketModel"
import { TecnicoModel } from "./TecnicoModel"
import { ReglaAutotriageModel } from "./ReglaAutotriage"

export interface AsignacionModel {
  id: number
  id_ticket: number
  id_tecnico: number
  fecha_asignacion: Date
  metodo: String
  justificacion: String
  id_regla_autotriage: Number
  ticket:TicketModel
  tecnico: TecnicoModel
  regla_autotriage: ReglaAutotriageModel
}