import { CategoriaModel } from "./CategoriaModel"
import { EspecialidadModel } from "./EspecialidadModel"

export interface CategoriaEspecialidadModel {
  id_categoria: number
  id_especialidad: number
  categoria: CategoriaModel
  especialidad: EspecialidadModel
}