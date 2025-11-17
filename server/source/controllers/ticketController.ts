import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class TicketController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.ticket.findMany({
      orderBy: {
        descripcion: "asc",
      },
      include: {
        solicitante: true,
        asignaciones: true,
        categoria: true,
      },
    });

    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.ticket.findUnique({
      where: {
        id: id,
      },
      include: {
        solicitante: true,
        asignaciones: true,
        categoria: true,
        valoracion: true,
        historial_tickets: {
          include: {
            ticket: true,
          },
        },
      },
    });
    response.json(plataforma);
  };

  create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const newTicket = await this.prisma.ticket.create({
        data: {
          titulo: body.titulo,
          descripcion: body.descripcion,
          fecha_creacion: new Date(),
          estado: body.estado || "Pendiente",
          prioridad: body.prioridad,
          id_solicitante: body.id_solicitante,
          id_categoria: body.id_categoria,
          fecha_cierre: body.fecha_cierre || null,
        },
      });

      response.status(201).json(newTicket);
    } catch (error) {
      console.error("Error creando ticket:", error);
      next(error);
    }
  };
}
