import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class CategoriaController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.categoria.findMany({
      orderBy: {
        nombre: "asc",
      },
      include: {
        acuerdo_nivel_servicio: true,
        tickets: true,
        categoriaEspecialidad: true,
        categoriaEtiqueta: true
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
    const plataforma = await this.prisma.categoria.findUnique({
      where: {
        id: id,
      },
      include: {
        acuerdo_nivel_servicio: true,
        tickets: true,
        categoriaEspecialidad: true,
        categoriaEtiqueta: true
      }
    });
    response.json(plataforma);
  };
}
