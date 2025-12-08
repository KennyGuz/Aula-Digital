import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class ImagenTicketController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.imagenTicket.findMany();
    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.imagenTicket.findUnique({
      where: {
        id: id,
      },
    });
    response.json(plataforma);
  };

    create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const newTecnico = await this.prisma.imagenTicket.create({
        data: {
          id_historial: body.id_historial,
          url_imagen: body.url_imagen,
          fecha_carga: new Date(),
        },
      });

      return response.status(201).json(newTecnico);
    } catch (error) {
      console.error("Error creando imagen ticket:", error);
      next(error);
    }
  };
}
