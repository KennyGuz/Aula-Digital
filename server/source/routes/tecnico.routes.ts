import { Router } from 'express'
import { TecnicoController } from '../controllers/tecnicoController'


export class TecnicoRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new TecnicoController()
        
        router.get('/',controller.get)
        router.get("/usuario/:id", controller.getByIdUsuario);
        router.post('/', controller.create)
        router.put("/:id", controller.update)
        return router
    }


}