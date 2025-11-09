import { CategoriaModel } from "./CategoriaModel"

export interface AcuerdoNivelServicioModel {
  id: Number
  tiempo_max_respuesta: Number
  tiempo_max_resolucion: Number
  categorias: CategoriaModel[]
}