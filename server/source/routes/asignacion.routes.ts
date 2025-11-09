import { Router } from 'express'
import { AsignacionController } from '../controllers/asignacionController'


export class AsignacionRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new AsignacionController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        return router
    }


}