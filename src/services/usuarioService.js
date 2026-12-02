import { connAdmin } from "../config/database";
import UsuarioModel from "../models/usuarioModel";

class UsuarioService {
    static async criarDocente(dados) {
        const {
            nome,
            email
        } = dados;
        const nomeLimpo = nome.trim();
        const emailLimpo = email.trim().toLowerCase();
        if (!nomeLimpo || emailLimpo) {
            throw new Error(`Nome e e-mail são
                obrigatórios`);
        }
        /*chamaria um método validarDominioSenac
        de AuthService.js*/
        /* Apoio cria usuário no Supabase Auth,
        mas não registra a senha dele (password) */
        const {
            data: auth,
            error: erroAuth
        } = await connAdmin.auth.admin.createUser({
            email: emailLimpo,
            user_metadata: {
                display_name: nomeLimpo
            }
        });
        if (erroAuth) {
            throw erroAuth
        }
        const id_usuario = auth.user.id;
        try {
            const usuario = await UsuarioModel.criarUsuario(
                id_usuario,
                "Docente",
                num_registro
            );
            return {
                usuario: usuario,
                nome: nomeLimpo,
                email: emailLimpo
            };
        }
        catch (error) {
            await connAdmin.auth.admin.deleteUser(id_usuario);
            throw error;
        }
    }
}

export default UsuarioService;
