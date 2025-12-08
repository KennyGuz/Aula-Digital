import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class AsignacionController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.asignacion.findMany({
      include: {
        ticket: true,
        tecnico: {
          include: {
            usuario: true,
          },
        },
        regla_autotriage: true,
      },
    });
    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.asignacion.findUnique({
      where: {
        id: id,
      },
      include: {
        ticket: true,
        tecnico: {
          include: {
            usuario: true,
          },
        },
        regla_autotriage: true,
      },
    });
    response.json(plataforma);
  };
  /*
  create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const newAsignacion = await this.prisma.asignacion.create({
        data: {
          id_ticket: Number(body.id_ticket),
          id_tecnico: Number(body.id_tecnico),
          fecha_asignacion: new Date(body.fecha_asignacion),
          metodo: body.metodo,
          justificacion: body.justificacion,
          id_regla_autotriage: null,
        },
      });

      response.status(201).json(newAsignacion);
    } catch (error) {
      console.error("🔥 ERROR PRISMA:", error);
      response.status(500).json({
        message: "Error creando la asignación",
        error,
      });
    }
  };
  */

  create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const result = await this.prisma.$transaction(async (prisma) => {
        // ✅ CONVERSIONES CORRECTAS
        const idTicket = Number(body.id_ticket);
        const idTecnico = Number(body.id_tecnico);
        const fechaAsignacion = body.fecha_asignacion
          ? new Date(body.fecha_asignacion)
          : new Date();

        // 1️⃣ Crear asignación
        const nuevaAsignacion = await prisma.asignacion.create({
          data: {
            id_ticket: idTicket,
            id_tecnico: idTecnico,
            fecha_asignacion: fechaAsignacion,
            metodo: body.metodo,
            justificacion: body.justificacion,
            id_regla_autotriage: body.id_regla_autotriage ?? null,
          },
        });

        // 2️⃣ Cambiar estado del ticket
        await prisma.ticket.update({
          where: { id: idTicket },
          data: { estado: "Asignado" },
        });

        // 3️⃣ Crear historial (⚠️ id_responsable debe ser USUARIO, no TECNICO)
        const tecnico = await prisma.tecnico.findUnique({
          where: { id_usuario: idTecnico },
        });

        await prisma.historialTicket.create({
          data: {
            id_ticket: idTicket,
            estado: "Asignado",
            fecha_cambio: new Date(),
            id_responsable: tecnico!.id_usuario,
            observaciones: "Asignación manual de técnico",
          },
        });

        await this.prisma.notificacion.create({
          data: {
            tipo: "Asignación",
            id_remitente: null,
            id_destinatario: idTecnico,
            estado: "No Leida",
            mensaje: `Se te asignó el ticket #${idTicket}`,
            fecha: new Date(),
          },
        });

        return nuevaAsignacion;
      });

      response.status(201).json(result);
    } catch (error) {
      console.error("ERROR REAL:", error);
      next(error);
    }
  };

  async autoAssignAll(req: Request, res: Response) {
  try {
    console.log("=== INICIANDO AUTOTRIAGE ===");

    const ticketsPendientes = await this.prisma.ticket.findMany({
      where: { estado: "Pendiente" },
    });

    if (ticketsPendientes.length === 0) {
      return res.json({
        ok: true,
        totalPendientes: 0,
        totalAsignados: 0,
        resultados: [],
      });
    }

    const tecnicos = await this.prisma.tecnico.findMany({
      include: { usuario: true },
    });

    if (!tecnicos.length) {
      return res.status(400).json({
        ok: false,
        mensaje: "No hay técnicos registrados",
      });
    }

    let totalAsignados = 0;
    const resultados: any[] = [];

    for (const ticket of ticketsPendientes) {
      const tecnico = tecnicos[totalAsignados % tecnicos.length];

      const asignacion = await this.prisma.asignacion.create({
        data: {
          id_ticket: ticket.id,
          id_tecnico: tecnico.id_usuario,
          fecha_asignacion: new Date(),
          metodo: "AUTO",
          justificacion: "Asignación automática por sistema",
          
        },
      });

      await this.prisma.ticket.update({
        where: { id: ticket.id },
        data: { estado: "Asignado" },
      });

      // ✅ NOTIFICACIÓN AL TÉCNICO
      const notiTecnico = await this.prisma.notificacion.create({
        data: {
          tipo: "ASIGNACION",
          id_remitente: ticket.id_solicitante,
          id_destinatario: tecnico.id_usuario,
          mensaje: `Se te asignó el ticket #${ticket.id}`,
          estado: "No Leida",
          fecha: new Date()
        },
      });

      // ✅ NOTIFICACIÓN AL USUARIO
      const notiUsuario = await this.prisma.notificacion.create({
        data: {
          tipo: "ASIGNACION",
          id_remitente: tecnico.id_usuario,
          id_destinatario: ticket.id_solicitante,
          mensaje: `Tu ticket #${ticket.id} ha sido asignado a un técnico`,
          estado: "No Leida",
          fecha: new Date()
        },
      });

      // ✅ HISTORIAL
      await this.prisma.historialTicket.create({
        data: {
          id_ticket: ticket.id,
          estado: "ASIGNADO",
          observaciones: "Ticket asignado automáticamente",
          id_responsable: tecnico.id_usuario,
          fecha_cambio: new Date(),
        },
      });

      totalAsignados++;

      resultados.push({
        ticket: ticket.id,
        tecnico: tecnico.id_usuario,
        asignacion: asignacion.id,
      });
    }

    return res.json({
      ok: true,
      totalPendientes: ticketsPendientes.length,
      totalAsignados,
      resultados,
    });

  } catch (error: any) {
    console.error("🔥 ERROR AUTOTRIAGE REAL:", error);

    return res.status(500).json({
      ok: false,
      mensaje: "Error interno en autotriage",
      error: error.message,
    });
  }
}
/*
  cambiarEstadoTicket = async (req: Request, res: Response) => {
  try {
    const idAsignacion = Number(req.params.id);
    const { estado } = req.body;

    const asignacion = await this.prisma.asignacion.findUnique({
      where: { id: idAsignacion },
      include: { ticket: true }
    });

    if (!asignacion)
      return res.status(404).json({ message: "Asignación no encontrada" });

    // ✅ 1. Cambiar estado del ticket
    const ticketActualizado = await this.prisma.ticket.update({
      where: { id: asignacion.id_ticket },
      data: { estado }
    });

    // ✅ 2. Guardar HISTORIAL
    await this.prisma.historialTicket.create({
      data: {
        id_ticket: asignacion.id_ticket,
        estado,
        fecha_cambio: new Date(),
        id_responsable: asignacion.id_tecnico,
        observaciones: `Estado cambiado a ${estado}`
      }
    });

    // ✅ 3. Notificar según quién cambia el estado
    const destinatario =
      estado === "Resuelto"
        ? asignacion.id_tecnico   // Técnico recibe
        : asignacion.ticket.id_solicitante; // Usuario recibe

    await this.prisma.notificacion.create({
      data: {
        tipo: "Cambio de estado",
        id_remitente: asignacion.id_tecnico,
        id_destinatario: destinatario,
        estado: "No Leida",
        mensaje: `El ticket #${asignacion.id_ticket} cambió a ${estado}`,
        fecha: new Date()
      }
    });

    res.json({
      ok: true,
      ticket: ticketActualizado
    });

  } catch (error) {
    console.error("ERROR CAMBIANDO ESTADO:", error);
    res.status(500).json({ message: "Error cambiando estado" });
  }
};
*/

cambiarEstadoTicket = async (req: Request, res: Response) => {
  try {
    const idAsignacion = Number(req.params.id);
    const { estado } = req.body;

    const asignacion = await this.prisma.asignacion.findUnique({
      where: { id: idAsignacion },
      include: {
        ticket: true,
        tecnico: {
          include: { usuario: true }
        }
      }
    });

    if (!asignacion) {
      return res.status(404).json({ message: "Asignación no encontrada" });
    }

    // ✅ 1. Actualizar estado del ticket
    const ticketActualizado = await this.prisma.ticket.update({
      where: { id: asignacion.id_ticket },
      data: { estado }
    });

    // ✅ 2. Guardar historial
    await this.prisma.historialTicket.create({
      data: {
        id_ticket: asignacion.id_ticket,
        estado,
        fecha_cambio: new Date(),
        id_responsable: asignacion.id_tecnico, // técnico que ejecutó acción
        observaciones: `${estado}`
      }
    });

    // ✅ 3. Crear notificación según estado
    let destinatario = null;
    let mensaje = "";

    if (estado === "En Proceso") {
      destinatario = asignacion.ticket.id_solicitante; // usuario
      mensaje = "Su ticket ha sido tomado por un técnico.";
    }

    if (estado === "Resuelto") {
      destinatario = asignacion.id_tecnico; // técnico
      mensaje = "El usuario marcó el ticket como Resuelto.";
    }

    if (destinatario) {
      await this.prisma.notificacion.create({
        data: {
          tipo: "TICKET",
          mensaje,
          estado: "No Leida",
          id_remitente: asignacion.id_tecnico,
          id_destinatario: destinatario,
          fecha: new Date()
        }
      });
    }

    return res.json({
      ok: true,
      ticket: ticketActualizado
    });

  } catch (error) {
    console.error("Error cambiando estado:", error);
    return res.status(500).json({ message: "Error cambiando el estado" });
  }
};

}
