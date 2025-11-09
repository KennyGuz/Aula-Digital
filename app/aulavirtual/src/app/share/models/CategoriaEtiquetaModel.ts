import { CategoriaModel } from "./CategoriaModel"
import { EtiquetaModel } from "./EtiquetaModel"

export interface CategoriaEtiquetaModel {
  id_categoria: Number
  id_etiqueta: Number
  categoria: CategoriaModel
  etiqueta: EtiquetaModel
}