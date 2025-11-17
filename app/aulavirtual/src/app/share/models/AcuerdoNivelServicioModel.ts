import { CategoriaModel } from "./CategoriaModel"

export interface AcuerdoNivelServicioModel {
  id: number
  tiempo_max_respuesta: number
  tiempo_max_resolucion: number
  categorias: CategoriaModel[]
}