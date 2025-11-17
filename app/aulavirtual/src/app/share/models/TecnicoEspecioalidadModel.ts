import { UsuarioModel } from "./UsuarioModel"
import { TecnicoModel } from "./TecnicoModel"
import { AsignacionModel } from "./AsignacionesModel"
import { EspecialidadModel } from "./EspecialidadModel"

export interface TecnicoEspecioalidadModel {
  id_tecnico: number
  id_especialidad: number
  tecnico: TecnicoModel
  especialidad: EspecialidadModel
}