import { Router } from 'express'
import { CategoriaController } from '../controllers/categoriaController'
import { EtiquetaController } from '../controllers/etiquetaController'
import { HistorialTicketController } from '../controllers/historialticketController'


export class HistorialTicketRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new HistorialTicketController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        return router
    }


}