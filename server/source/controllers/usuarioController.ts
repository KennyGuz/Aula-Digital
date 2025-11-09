import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class UsuarioController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.usuario.findMany({
      orderBy: {
        nombre: "asc",
      },
      include: {
        tecnico: true,
        historial_tickets: true,
        notificaciones_enviadas: true,
        notificaciones_recibidas: true,
        tickets_solicitados: true,
      }
    });
    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.usuario.findUnique({
      where: {
        id: id,
      },
    });
    response.json(plataforma);
  };
}
