import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class CategoriaEspecialidadController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.categoriaEspecialidad.findMany({

    });
    response.json(plataformas);
  };

    create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const newVideojuego = await this.prisma.categoriaEspecialidad.create({
        data: {
          id_categoria: body.id_categoria,
          id_especialidad: body.id_especialidad,
        },
      });
      response.status(201).json(newVideojuego);
    } catch (error) {
      console.error("Error creando especialidad:", error);
      next(error);
    }
  };

  deleteByCategoria = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id_categoria = Number(req.params.id_categoria);

    await this.prisma.categoriaEspecialidad.deleteMany({
      where: { id_categoria }
    });

    res.json({ message: "Relaciones de categoria - especialidad eliminadas" });
  } catch (error) {
    console.error("Error eliminando relaciones:", error);
    next(error);
  }
};

}
