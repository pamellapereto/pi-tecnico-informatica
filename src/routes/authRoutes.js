import { Router } from "express";
import AuthController from
"../controllers/authController.js";
import AuthMiddleware from "../middlewares/authMiddleware.js";
import ApoioMiddleware from "../middlewares/apoioMiddleware.js";
const router = Router();

router.post("/cadastrar", function (req, res) {
    AuthController.cadastrar(req, res)
});

router.post("/login", (req, res) => {
    AuthController.login(req, res)
});
router.post ("/cadastrar/usuario",
    AuthMiddleware.validarToken,
    ApoioMiddleware.validarPerfil,
    //UsuarioController.cadastrar
)


/* 
http://localhost:3000/autenticacao/cadastrar
http://localhost:3000/autenticacao/login

*/
export default router;
