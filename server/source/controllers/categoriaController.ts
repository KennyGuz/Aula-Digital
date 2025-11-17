import { parse } from "path";
import { PrismaClient } from "../../generated/prisma";
import e, { Request, Response, NextFunction } from "express";
import { etiquetas } from "../../prisma/seeds/etiquetas";

export class CategoriaController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.categoria.findMany({
      orderBy: {
        nombre: "asc",
      },
      include: {
        acuerdo_nivel_servicio: true,
        categoriaEtiqueta: {
          include: {
            etiqueta: true,
          },
        },
        categoriaEspecialidad: {
          include: {
            especialidad: true,
          },
        },
        tickets: true,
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
    const plataforma = await this.prisma.categoria.findUnique({
      where: { id },
      include: {
        acuerdo_nivel_servicio: true,
        categoriaEtiqueta: {
          include: {
            etiqueta: true,
          },
        },
        categoriaEspecialidad: {
          include: {
            especialidad: true,
          },
        },
        tickets: true,
      },
    });
    response.json(plataforma);
  };

  create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const newVideojuego = await this.prisma.categoria.create({
        data: {
          nombre: body.nombre,
          id_acuerdo_nivel_servicio: body.id_acuerdo_nivel_servicio,
        },
      });
      response.status(201).json(newVideojuego);
    } catch (error) {
      console.error("Error creando videojuego:", error);
      next(error);
    }
  };

  update = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const idCategoria = parseInt(request.params.id);

      const categoriaExistente = await this.prisma.categoria.findUnique({
        where: { id: idCategoria },
      });

      if (!categoriaExistente) {
        return response.status(404).json({ message: "La categoria no Existe" });
      }

      // crear arrays para create en prisma, manejando undefined
      const createEtiquetas = body.categoriaEtiqueta;

      const createEspecialidades = body.categoriaEspecialidad;

      const updateCategoria = await this.prisma.categoria.update({
        where: { id: idCategoria },
        data: {
          nombre: body.nombre,
          id_acuerdo_nivel_servicio: body.id_acuerdo_nivel_servicio,
          categoriaEtiqueta: {
            deleteMany: { id_categoria: idCategoria },
            create: createEtiquetas,
          },
          categoriaEspecialidad: {
            deleteMany: { id_categoria: idCategoria },
            create: createEspecialidades,
          },
        },
      });

      return response.json(updateCategoria);
    } catch (error) {
      console.error("Error actualizando categoría:", error);
      next(error);
    }
  };
  
}
