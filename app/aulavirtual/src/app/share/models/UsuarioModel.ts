import { HistorialTicketModel } from "./HistorialTicketModel";
import { NotificacionModel } from "./Notificacion";
import { TecnicoModel } from "./TecnicoModel";
import { TicketModel } from "./TicketModel";


export interface UsuarioModel {
  id: number
  nombre: String
  correo: String
  contrasena_encriptada: String
  rol: string
  ultimo_inicio_sesion: Date
  carga_trabajo: number
  estado_disponibilidad: String
  tecnico: TecnicoModel  
  tickets_solicitados: TicketModel[]
  historial_tickets: HistorialTicketModel[]
  notificaciones_enviadas: NotificacionModel[] 
  notificaciones_recibidas: NotificacionModel[]
}