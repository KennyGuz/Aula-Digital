import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class EspecialidadController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.especialidad.findMany({
      orderBy: {
        nombre: "asc",
      },
      include: {
        categoriaEspecialidad: true,
        tecnicoEspecialidad: true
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
    const plataforma = await this.prisma.especialidad.findUnique({
      where: {
        id: id,
      },
      include: {
        categoriaEspecialidad: true,
        tecnicoEspecialidad: true
      }
    });
    response.json(plataforma);
  };
}
