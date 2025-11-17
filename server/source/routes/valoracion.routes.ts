import { Router } from 'express'
import { UsuarioController } from '../controllers/usuarioController'
import { ValoracionController } from '../controllers/valoracionController'


export class ValoracionRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new ValoracionController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        return router
    }


}