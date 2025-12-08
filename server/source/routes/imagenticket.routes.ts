import { Router } from 'express'
import { CategoriaController } from '../controllers/categoriaController'
import { EtiquetaController } from '../controllers/etiquetaController'
import { ImagenTicketController } from '../controllers/imagenticketController'


export class ImagenTicketRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new ImagenTicketController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        router.post('/', controller.create);
        return router
    }


}