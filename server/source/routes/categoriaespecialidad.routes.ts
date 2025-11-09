import { Router } from 'express'
import { CategoriaController } from '../controllers/categoriaController'
import { CategoriaEspecialidadController } from '../controllers/categoriaespecialidadController'


export class CategoriaEspecialidadRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new CategoriaEspecialidadController()
        
        router.get('/',controller.get)
        return router
    }


}