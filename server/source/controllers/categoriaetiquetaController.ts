import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class CategoriaEtiquetaController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.categoriaEtiqueta.findMany({
      include: {
        categoria: true,
        etiqueta: true
      }
    });
    response.json(plataformas);
  };
}
