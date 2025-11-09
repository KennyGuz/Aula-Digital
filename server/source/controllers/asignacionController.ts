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
            usuario: true
          }},
        regla_autotriage: true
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
    const plataforma = await this.prisma.asignacion.findUnique({
      where: {
        id: id,
      },
      include: {
        ticket: true,
        tecnico: {
          include: {
            usuario: true
          }
        },
        regla_autotriage: true
      }
    });
    response.json(plataforma);
  };
}
