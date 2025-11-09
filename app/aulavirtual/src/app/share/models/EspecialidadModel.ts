import { CategoriaEspecialidadModel } from "./CategoriaEspecialidadModel"
import { TecnicoEspecioalidadModel } from "./TecnicoEspecioalidadModel"

export interface EspecialidadModel {
  id: number
  nombre: string
  tecnicoEspecialidad: TecnicoEspecioalidadModel[]
  categoriaEspecialidad: CategoriaEspecialidadModel
}