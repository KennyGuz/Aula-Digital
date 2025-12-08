import { Router } from 'express'
import { CategoriaController } from '../controllers/categoriaController'
import { EtiquetaController } from '../controllers/etiquetaController'
import { ReglaAutotriageController } from '../controllers/reglaautoritageController'


export class ReglaAutotriageRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new ReglaAutotriageController()
        
        router.get('/',controller.get)
        router.get("/:id", controller.getById);
        return router
    }


}