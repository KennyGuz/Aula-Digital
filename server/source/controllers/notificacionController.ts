import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class NotificacionController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.notificacion.findMany({});
    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.notificacion.findUnique({
      where: {
        id: id,
      },
    });
    response.json(plataforma);
  };

  create = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const {
      tipo,
      id_remitente,
      id_destinatario,
      estado,
      mensaje
    } = request.body;

    // ✅ VALIDACIONES
    if (!tipo || !id_destinatario || !mensaje) {
      return response.status(400).json({
        success: false,
        message: "Faltan datos obligatorios"
      });
    }

    // ✅ VALIDAR QUE EXISTAN LOS USUARIOS
    const remitenteExiste = id_remitente
      ? await this.prisma.usuario.findUnique({ where: { id: id_remitente } })
      : true;

    const destinatarioExiste = await this.prisma.usuario.findUnique({
      where: { id: id_destinatario }
    });

    if (!remitenteExiste) {
      return response.status(400).json({
        success: false,
        message: "El remitente no existe"
      });
    }

    if (!destinatarioExiste) {
      return response.status(400).json({
        success: false,
        message: "El destinatario no existe"
      });
    }

    const nuevaNotificacion = await this.prisma.notificacion.create({
      data: {
        tipo,
        id_remitente: id_remitente ?? null,
        id_destinatario,
        estado: estado ?? "No Leida",
        mensaje,
        fecha: new Date()
      }
    });

    response.status(201).json({
      success: true,
      message: "Notificación creada correctamente",
      data: nuevaNotificacion
    });

  } catch (error: any) {
    console.error("ERROR REAL:", error);

    response.status(500).json({
      success: false,
      message: "Error interno al crear la notificación",
      error: error.message || error
    });
  }
};


cambiarEstado = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const notificacion = await this.prisma.notificacion.update({
      where: { id },
      data: { estado: "Leido" },
    });

    res.json(notificacion);

  } catch (error) {
    console.error("Error cambiando estado notificación:", error);
    res.status(500).json({ message: "Error al marcar como leída" });
  }
};

marcarComoLeido = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const notificacion = await this.prisma.notificacion.update({
      where: { id },
      data: { estado: "Leido" },
    });

    res.json({
      ok: true,
      mensaje: "Notificación marcada como leída",
      notificacion,
    });

  } catch (error) {
    console.error("Error al marcar como leída:", error);
    res.status(500).json({
      ok: false,
      mensaje: "Error al marcar como leída",
    });
  }
};

}
