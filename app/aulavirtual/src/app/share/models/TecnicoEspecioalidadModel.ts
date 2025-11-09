import { UsuarioModel } from "./UsuarioModel"
import { TecnicoModel } from "./TecnicoModel"
import { AsignacionModel } from "./AsignacionesModel"

export interface TecnicoEspecioalidadModel {
  id_usuario: number
  usuario: UsuarioModel
  tecnicoEspecialidad: TecnicoModel[]
  asignaciones: AsignacionModel[]
}