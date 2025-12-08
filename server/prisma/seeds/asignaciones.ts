export const asignaciones = [
    /*
model Asignacion {
  id                 Int             @id @default(autoincrement())
  id_ticket          Int
  id_tecnico         Int
  fecha_asignacion   DateTime?
  metodo             String          @db.VarChar(10)
  justificacion      String?         @db.Text
  id_regla_autotriage Int?
  ticket             Ticket          @relation("TicketAsignacion", fields: [id_ticket], references: [id], onDelete: Cascade)
  tecnico            Tecnico         @relation("TecnicoAsignado", fields: [id_tecnico], references: [id_usuario], onDelete: Restrict)
  regla_autotriage   ReglaAutotriage? @relation("ReglaAsignacion", fields: [id_regla_autotriage], references: [id], onDelete: SetNull)
}*/
    {
        id_ticket: 1,
        id_tecnico: 2,
        fecha_asignacion: new Date("2025-09-27"),
        metodo: "metodo 1",
        justificacion: "justificacion 1",
        id_regla_autotriage: 1,
        
    },

    {
        id_ticket: 2,
        id_tecnico: 3,
        fecha_asignacion: new Date("2025-09-27"),
        metodo: "metodo 2",
        justificacion: "justificacion 2",
        id_regla_autotriage: 2
        
    },

    {
        id_ticket: 3,
        id_tecnico: 6,
        fecha_asignacion: new Date("2025-09-27"),
        metodo: "metodo 3",
        justificacion: "justificacion 3",
        id_regla_autotriage: 3
    },
    {
        id_ticket: 3,
        id_tecnico: 6,
        fecha_asignacion: new Date("2025-09-26"),
        metodo: "metodo 4",
        justificacion: "justificacion 4",
        id_regla_autotriage: 3
    },
    {
        id_ticket: 3,
        id_tecnico: 6,
        fecha_asignacion: new Date("2025-09-25"),
        metodo: "metodo 4",
        justificacion: "justificacion 4",
        id_regla_autotriage: 3
    },
    {
        id_ticket: 3,
        id_tecnico: 6,
        fecha_asignacion: new Date("2025-09-24"),
        metodo: "metodo 4",
        justificacion: "justificacion 4",
        id_regla_autotriage: 3
    }
]