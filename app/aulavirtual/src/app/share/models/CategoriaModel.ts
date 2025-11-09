
import { AcuerdoNivelServicioModel } from "./AcuerdoNivelServicioModel";
import { CategoriaEspecialidadModel } from "./CategoriaEspecialidadModel";
import { CategoriaEtiquetaModel } from "./CategoriaEtiquetaModel";
import { TicketModel } from "./TicketModel";

export interface CategoriaModel {
  id: number
  nombre: String
  id_acuerdo_nivel_servicio: number
  acuerdo_nivel_servicio: AcuerdoNivelServicioModel
  tickets: TicketModel[]
  categoriaEtiqueta: CategoriaEtiquetaModel[]
  categoriaEspecialidad: CategoriaEspecialidadModel[]
}