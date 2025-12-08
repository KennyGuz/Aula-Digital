import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class HistorialTicketController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.historialTicket.findMany({});
    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.historialTicket.findUnique({
      where: {
        id: id,
      },
      include:{
        ticket:true,
        responsable:true
        
      }
    });
    response.json(plataforma);
  };
}
