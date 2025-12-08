import { Router } from 'express'
import { CategoriaController } from '../controllers/categoriaController'
import { EtiquetaController } from '../controllers/etiquetaController'
import { ReglaAutotriageController } from '../controllers/reglaautoritageController'
import { NotificacionController } from '../controllers/notificacionController'


export class NotificacionRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new NotificacionController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        router.post('/', controller.create);
        router.patch("/:id/leido", controller.marcarComoLeido);



        return router
    }


}