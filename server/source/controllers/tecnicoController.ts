import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class TecnicoController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.tecnico.findMany({
      include: {
        tecnicoEspecialidad: {
          include: {
            especialidad: {
              include: {
                categoriaEspecialidad: true,
              },
            },
          },
        },
        usuario: true,
      },
    });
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
      include: {
        usuario: {
          include: {
            historial_tickets: true,
            notificaciones_enviadas: true,
            notificaciones_recibidas: true,
            tickets_solicitados: true,
          },
        },
      },
    });
    response.json(plataforma);
  };

  create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const newTecnico = await this.prisma.tecnico.create({
        data: {
          id_usuario: body.id_usuario,
        },
      });

      return response.status(201).json(newTecnico);
    } catch (error) {
      console.error("Error creando técnico:", error);
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = parseInt(req.params.id);
      const tecnico = await this.prisma.tecnico.upsert({
        where: { id_usuario: id },
        create: { id_usuario: id },
        update: {},
      });
      return res.json(tecnico);
    } catch (error) {
      console.error("Error actualizando técnico:", error);
      next(error);
    }
  };
}
