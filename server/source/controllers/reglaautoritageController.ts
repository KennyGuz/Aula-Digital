import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class ReglaAutotriageController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.reglaAutotriage.findMany({});
    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.reglaAutotriage.findUnique({
      where: {
        id: id,
      },
    });
    response.json(plataforma);
  };
}
