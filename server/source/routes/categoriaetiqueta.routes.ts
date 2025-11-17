import { Router } from 'express'
import { CategoriaEtiquetaController } from '../controllers/categoriaetiquetaController'


export class CategoriaEtiquetaRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new CategoriaEtiquetaController()
        router.get('/',controller.get)
        router.post('/',controller.create)
        router.delete('/categoria/:id_categoria', controller.deleteByCategoria);
        return router
    }


}