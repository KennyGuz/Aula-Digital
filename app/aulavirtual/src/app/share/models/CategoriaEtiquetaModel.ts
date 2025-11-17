import { CategoriaModel } from "./CategoriaModel"
import { EtiquetaModel } from "./EtiquetaModel"

export interface CategoriaEtiquetaModel {
  id_categoria: number
  id_etiqueta: number
  categoria: CategoriaModel
  etiqueta: EtiquetaModel
}