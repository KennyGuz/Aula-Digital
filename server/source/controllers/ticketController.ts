import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class TicketController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.ticket.findMany({
      orderBy: {
        descripcion: "asc",
      },
      include: {
        solicitante: true,
        asignaciones: true,
        categoria: true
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
    const plataforma = await this.prisma.ticket.findUnique({
      where: {
        id: id,
      },
      include:{
        solicitante: true,
        asignaciones: true,
        categoria: true
      }
    });
    response.json(plataforma);
  };
}
