import { AsignacionModel } from "./AsignacionesModel"
import { CategoriaModel } from "./CategoriaModel"
import { HistorialTicketModel } from "./HistorialTicketModel"
import { UsuarioModel } from "./UsuarioModel"
import { ValoracionModel } from "./Valoracion"

export interface TicketModel {
  id: number
  titulo: String
  descripcion: String
  fecha_creacion: Date
  estado: String
  prioridad: number
  id_solicitante: number
  id_categoria: CategoriaModel
  fecha_cierre: Date
  solicitante: UsuarioModel
  categoria: CategoriaModel
  historial_tickets: HistorialTicketModel[]
  asignaciones: AsignacionModel[]
  valoracion: ValoracionModel[]
}