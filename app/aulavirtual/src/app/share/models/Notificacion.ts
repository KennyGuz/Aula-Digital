import { UsuarioModel } from "./UsuarioModel"

export interface NotificacionModel {
  id: number
  tipo: string
  id_remitente: number
  id_destinatario: number
  fecha: Date
  estado: string
  mensaje: string
  remitente: UsuarioModel
  destinatario: UsuarioModel
}