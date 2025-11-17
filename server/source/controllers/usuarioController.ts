import { PrismaClient } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";

export class UsuarioController {
  prisma = new PrismaClient();

  get = async (request: Request, response: Response, next: NextFunction) => {
    const plataformas = await this.prisma.usuario.findMany({
      omit:{
        contrasena_encriptada: true
      },
      include: {
        tecnico: {
          include: {
            tecnicoEspecialidad: true
          }
        },
        historial_tickets: true,
        notificaciones_enviadas: true,
        notificaciones_recibidas: true,
        tickets_solicitados: true,
      }
    });
    response.json(plataformas);
  };
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction
  ) => {
    let id = parseInt(request.params.id);
    const plataforma = await this.prisma.usuario.findUnique({
      omit:{
        contrasena_encriptada: true
      },
      where: {
        id: id,
      },
      include: {
        tecnico: {
          include: {
            tecnicoEspecialidad: {
              include: {
                especialidad: true
              }
            }
          }
        },
        historial_tickets: true,
        notificaciones_enviadas: true,
        notificaciones_recibidas: true,
        tickets_solicitados: true,
      },
    });
    response.json(plataforma);
  };

  create = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const body = request.body;

      const newUsuario = await this.prisma.usuario.create({
        data: {
          nombre: body.nombre,
          correo: body.correo,
          contrasena_encriptada: body.contrasena_encriptada,
          rol: body.rol,
          ultimo_inicio_sesion: null,
          carga_trabajo: 0,
          estado_disponibilidad: body.estado_disponibilidad
        }        
      });
      response.status(201).json(newUsuario);
    }catch(error){
      console.error("Error creando al usuario:", error);
      next(error);
    }
  }

  update = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const id = parseInt(request.params.id);
    const body = request.body;

    const usuarioActualizado = await this.prisma.usuario.update({
      where: { id },
      data: {
        nombre: body.nombre,
        correo: body.correo,
        contrasena_encriptada: body.contrasena_encriptada,
        rol: body.rol,
        estado_disponibilidad: body.estado_disponibilidad,
        carga_trabajo: body.carga_trabajo ?? 0,
      }
    });

    response.json(usuarioActualizado);

  } catch (error) {
    console.error("Error actualizando el usuario:", error);
    next(error);
  }
};

}
