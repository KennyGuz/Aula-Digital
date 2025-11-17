import { Router } from 'express'
import { UsuarioController } from '../controllers/usuarioController'


export class UsuarioRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new UsuarioController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        router.post('/', controller.create);
        router.put('/:id', controller.update);
        return router
    }


}