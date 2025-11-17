import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class TecnicoEspecialidadController {
    prisma = new PrismaClient();

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id_tecnico, id_especialidad } = req.body;

            const rel = await this.prisma.tecnicoEspecialidad.create({
                data: {
                    id_tecnico,
                    id_especialidad,
                },
            });

            return res.status(201).json(rel);
        } catch (error) {
            console.error("Error creando relación técnico-especialidad:", error);
            next(error);
        }
    };

    // tecnicoespecialidadController.ts
    deleteByTecnico = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = parseInt(req.params.id);

            await this.prisma.tecnicoEspecialidad.deleteMany({
                where: { id_tecnico: id },
            });

            return res.status(200).json({ message: "Especialidades eliminadas" });
        } catch (error) {
            console.error("Error eliminando especialidades:", error);
            next(error);
        }
    };
}
