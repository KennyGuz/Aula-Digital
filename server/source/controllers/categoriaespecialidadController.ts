import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class CategoriaEspecialidadController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.categoriaEspecialidad.findMany({

    });
    response.json(plataformas);
  };
}
