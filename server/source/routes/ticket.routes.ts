import { Router } from 'express'
import { TicketController } from '../controllers/ticketController'


export class TicketRoutes {
    static get routes(): Router {
        const router= Router()
        const controller=new TicketController()
        
        router.get('/',controller.get);
        router.get("/:id", controller.getById);
        router.post('/', controller.create);
        router.patch('/:id/resolver', controller.resolverTicket.bind(controller));
        

        return router
    }


}