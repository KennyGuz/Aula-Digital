import { Router } from "express";
import { UsuarioController } from "../controllers/usuarioController";
import passport from "../config/passport";

export class UsuarioRoutes {
  static get routes(): Router {
    const router = Router();
    const controller = new UsuarioController();

    router.get(
  "/profile",
  passport.authenticate("jwt", { session: false }),
  controller.userAuth
);
    router.get("/", controller.get);
    router.get("/:id", controller.getById);
    router.post("/", controller.create);
    router.put("/:id", controller.update);
    router.post("/login", controller.login);

    
    return router;
  }
}
