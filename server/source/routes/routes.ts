import { Router } from "express";
import { UsuarioRoutes } from "./usuario.routes"
import { CategoriaRoutes } from "./categoria.routes";
import { AcuerdoNivelServicioRoutes } from "./acuerdobivelservicio.routes";
import { EspecialidadRoutes } from "./especialidad.routes";
import { TecnicoRoutes } from "./tecnico.routes";
import { TicketRoutes } from "./ticket.routes";
import { AsignacionRoutes } from "./asignacion.routes";
import { CategoriaEtiquetaRoutes } from "./categoriaetiqueta.routes";
import { EtiquetaRoutes } from "./etiqueta.routes";
import { CategoriaEspecialidadRoutes } from "./categoriaespecialidad.routes";
import { ValoracionRoutes } from "./valoracion.routes";
import { TecnicoEspecialidadRoutes } from "./tecnicoespecialidad.routes";


export class AppRoutes {
  static get routes(): Router {
    const router = Router();
    // ----Agregar las rutas----
    router.use("/usuario", UsuarioRoutes.routes);  
    router.use("/categoria", CategoriaRoutes.routes);  
    router.use("/acuerdonivelservicio", AcuerdoNivelServicioRoutes.routes);
    router.use("/especialidad", EspecialidadRoutes.routes);
    router.use("/tecnico", TecnicoRoutes.routes);
    router.use("/ticket", TicketRoutes.routes);
    router.use("/asignacion", AsignacionRoutes.routes);
    router.use("/categoriaetiqueta", CategoriaEtiquetaRoutes.routes);
    router.use("/etiqueta", EtiquetaRoutes.routes);
    router.use("/categoriaespecialidad", CategoriaEspecialidadRoutes.routes);
    router.use("/valoracion", ValoracionRoutes.routes);
    router.use("/tecnicoespecialidad", TecnicoEspecialidadRoutes.routes);
    return router;
  }
}
