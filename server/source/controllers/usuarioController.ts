import { PrismaClient, Usuario } from "../../generated/prisma";
import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import passport from "passport";
import { generateToken } from "../config/authUtils";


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

      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(body.contrasena_encriptada, salt);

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
/*
login = async (request: Request, response: Response, next: NextFunction) => {
  try {
    const correo = request.body.correo;
    const contrasena  = request.body.contrasena;

    // 1. Buscar usuario por correo
    const usuario = await this.prisma.usuario.findFirst({
      where: {
        correo: correo
      }
    });

    if (!usuario) {
      return response.status(404).json({
        mensaje: "Usuario no encontrado"
      });
    }

    // 2. Comparar contraseña
    const esValida = await bcrypt.compare(
      contrasena,
      usuario.contrasena_encriptada
    );

    if (!esValida) {
      return response.status(401).json({
        mensaje: "Contraseña incorrecta"
      });
    }

    // 3. Eliminar contraseña antes de devolver
    const { contrasena_encriptada, ...usuarioSinContrasena } = usuario;

    return response.json(usuarioSinContrasena);

  } catch (error) {
    console.error("Error en login:", error);
    next(error);
  }
};

  */

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { nombre, email, password, role } = req.body;

      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(password, salt);

      const user = await this.prisma.usuario.create({
        data: {
          nombre,
          correo: email,
          contrasena_encriptada: hash,
          rol: "Usuario",
        },
      });

      res.status(201).json({
        success: true,
        message: "Usuario creado",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  };
  login = (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate(
      "local",
      { session: false },
      (
        err: Error | null,
        user: Express.User | false | null,
        info: { message?: string }
      ) => {
        if (err) return next(err);
        if (!user) {
          return res
            .status(401)
            .json({ success: false, message: info.message });
        }
        const token = generateToken(user as Usuario);
        return res.json({
          success: true,
          message: "Inicio de sesión exitoso",
          token,
        });
      }
    )(req, res, next);
  };

    userAuth = async (req: any, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "No autorizado" });
    }

    return res.json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error interno" });
  }
};

}
