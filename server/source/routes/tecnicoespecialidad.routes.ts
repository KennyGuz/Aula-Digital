import { Router } from 'express'
import { TecnicoController } from '../controllers/tecnicoController'
import { TecnicoEspecialidadController } from '../controllers/tecnicoespecialidadController'


export class TecnicoEspecialidadRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new TecnicoEspecialidadController()   
        router.post('/', controller.create);
        router.delete("/tecnico/:id", controller.deleteByTecnico);
        return router
    }


}