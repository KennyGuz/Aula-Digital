import { Router } from 'express'
import { AcuerdoNivelServicioController } from '../controllers/acuerdonivelservicioController'


export class AcuerdoNivelServicioRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new AcuerdoNivelServicioController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        return router
    }


}