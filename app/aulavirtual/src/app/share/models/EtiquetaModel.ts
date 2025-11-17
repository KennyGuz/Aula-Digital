import { CategoriaEtiquetaModel } from "./CategoriaEtiquetaModel"

export interface EtiquetaModel {
  id: number
  nombre: string
  categoriaEtiqueta: CategoriaEtiquetaModel[]
}