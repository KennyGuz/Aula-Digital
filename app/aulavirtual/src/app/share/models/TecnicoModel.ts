import { UsuarioModel } from "./UsuarioModel"
import { TecnicoEspecioalidadModel } from "./TecnicoEspecioalidadModel"
import { AsignacionModel } from "./AsignacionesModel"

export interface TecnicoModel {
  id_usuario: number
  usuario: UsuarioModel
  tecnicoEspecialidad: TecnicoEspecioalidadModel[]
  asignaciones: AsignacionModel[]
}