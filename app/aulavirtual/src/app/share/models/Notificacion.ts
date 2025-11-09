import { UsuarioModel } from "./UsuarioModel"

export interface NotificacionModel {
  id: Number
  tipo: string
  id_remitente: Number
  id_destinatario: Number
  fecha: Date
  estado: string
  mensaje: string
  remitente: UsuarioModel
  destinatario: UsuarioModel
}