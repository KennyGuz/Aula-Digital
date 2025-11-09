/*model HistorialTicket {
  id              Int       @id @default(autoincrement())
  id_ticket       Int
  estado          String    @db.VarChar(20)
  fecha_cambio    DateTime?
  id_responsable  Int
  observaciones   String?   @db.Text
  ticket          Ticket    @relation("TicketHistorial", fields: [id_ticket], references: [id], onDelete: Cascade)
  responsable     Usuario   @relation("Responsable", fields: [id_responsable], references: [id], onDelete: Restrict)
  imagenes        ImagenTicket[] @relation("HistorialImagen")
}*/

export const historialestickets = [
    //Historial Ticket 1
    {
        id_ticket: 1,
        estado: "Estado 1",
        fecha_cambio: new Date("09/20/2025"),
        id_responsable: 2,
        observaciones: "Observacion 1"
    },

    //Historial Ticket 2
    {
        id_ticket: 2,
        estado: "Estado 2",
        fecha_cambio: new Date("09/20/2025"),
        id_responsable: 3,
        observaciones: "Observacion 2"
    },

    //Historial Ticket 3
    {
        id_ticket: 3,
        estado: "Estado 3",
        fecha_cambio: new Date("09/20/2025"),
        id_responsable: 6,
        observaciones: "Observacion 3"
    }
]