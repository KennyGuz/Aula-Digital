import { Router } from 'express'
import { AsignacionController } from '../controllers/asignacionController'


export class AsignacionRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new AsignacionController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        router.post('/', controller.create);
        router.post('/autotriage', controller.autoAssignAll.bind(controller));
        router.patch('/:id/estado', controller.cambiarEstadoTicket.bind(controller));


        return router
    }


}