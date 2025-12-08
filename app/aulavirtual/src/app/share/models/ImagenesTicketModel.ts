import { HistorialTicketModel } from "./HistorialTicketModel"

export interface ImagenTicketModel {
  id: number
  id_historial: number
  url_imagen: String
  fecha_carga: Date
  historial: HistorialTicketModel
}
