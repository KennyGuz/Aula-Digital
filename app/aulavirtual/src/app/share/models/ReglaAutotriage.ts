import { AsignacionModel } from "./AsignacionesModel"

export interface ReglaAutotriageModel {
  id: number
  nombre: string
  peso_prioridad: number
  peso_tiempo_sla: number
  umbral_carga: number
  activa: Boolean
  asignaciones: AsignacionModel[]
}