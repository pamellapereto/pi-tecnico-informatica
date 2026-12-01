import RecrutadorModel from "../models/recrutadorModel.js";
import EmpresaModel from "../models/empresaModel.js";

class RecrutadorService {
    static async completarPerfil(id_usuario, dados) {
        const {
            cargo
        } = dados;

        const cargoLimpo = cargo.trim();

        if (!cargoLimpo) {
            throw new Error(`Cargo do recrutador é obrigatório!`);
        }

        const empresaExistente = await EmpresaModel.buscarPorUsuarioPerfilEmpresa(id_usuario);
        if (!empresaExistente) {
            throw new Error(`Empresa não encontrada!`);
        }
        // const recrutadorExistente =
        //     await RecrutadorModel.buscarPorUsuario(id_usuario);

        // if (recrutadorExistente) {
        //     throw new Error(`O perfil desse recrutador já foi cadastrado!`);
        // }

        const recrutador = await RecrutadorModel.criar(
            id_usuario,
            empresaExistente.id_empresa,
            {
                cargo: cargoLimpo,
            }
        );

        return recrutador;
    }
}

export default RecrutadorService;
