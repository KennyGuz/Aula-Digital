import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class TecnicoController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.tecnico.findMany();
    response.json(plataformas);
  };
  getByIdUsuario = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.tecnico.findUnique({
      where: {
        id_usuario: id,
      },
    });
    response.json(plataforma);
  };
}
