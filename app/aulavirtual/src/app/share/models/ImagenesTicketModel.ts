import { HistorialTicketModel } from "./HistorialTicketModel"

export interface ImagenTicketModel {
  id: Number
  id_historial: Number
  url_imagen: String
  fecha_carga: Date
  historial: HistorialTicketModel
}
