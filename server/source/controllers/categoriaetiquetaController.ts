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

create = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const body = request.body;

    const newRelacion = await this.prisma.categoriaEtiqueta.create({
      data: {
        id_categoria: body.id_categoria,
        id_etiqueta: body.id_etiqueta,
      },
    });

    response.status(201).json(newRelacion);
  } catch (error) {
    console.error("Error creando CategoriaEtiqueta:", error);
    next(error);
  }
};



  deleteByCategoria = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id_categoria = Number(req.params.id_categoria);

    await this.prisma.categoriaEtiqueta.deleteMany({
      where: { id_categoria }
    });

    res.json({ message: "Relaciones de categoria - etiqueta eliminadas" });
  } catch (error) {
    console.error("Error eliminando relaciones:", error);
    next(error);
  }
};

}
