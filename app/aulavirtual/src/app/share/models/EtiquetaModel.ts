import { CategoriaEtiquetaModel } from "./CategoriaEtiquetaModel"

export interface EtiquetaModel {
  id: Number
  nombre: string
  categoriaEtiqueta: CategoriaEtiquetaModel[]
}