import ExemploModel from '../models/ExemploModel.js';

/**
 * @typedef {object} ReqBodyExemplo
 * @property {string} nome
 * @property {boolean} estado.required
 * @property {number} preco.required
 */

/**
 * POST /api/exemplos
 * @tag Exemplos
 * @summary Cria um novo registro de exemplo
 * @description Endpoint responsável por cadastrar um novo exemplo no sistema web.
 * Recebe os dados no corpo da requisição, valida os campos obrigatórios.
 * @param {ReqBodyExemplo} request.body.required
 *
 * @returns 201 - Registro criado com sucesso!
 * @returns 400 - Dados inválidos ou campos obriga´torios não inseridos
 * @returns 500 - Erro interno ao salvar
 */
export const criar = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ error: 'Corpo da requisição vazio. Envie os dados!' });
        }

        const { nome, estado, preco } = req.body;

        if (!nome){
            return res.status(400).json({ error: 'O campo "nome" é obrigatório!' });
        }
        if (preco === undefined || preco === null) {
            return res.status(400).json({ error: 'O campo "preco" é obrigatório!' });
        }

        const exemplo = new ExemploModel({ nome, estado, preco: parseFloat(preco) });
        const data = await exemplo.criar();

        return res.status(201).json({ message: 'Registro criado com sucesso!', data });
    } catch (error) {
        console.error('Erro ao criar:', error);
        return res.status(500).json({ error: 'Erro interno ao salvar o registro.' });
    }
};


/**
 * GET /api/exemplos
 * @tags Exemplos
 * @summary Busca todos os registros de exemplos
 * @description Endpoint responsável por buscar todos os exemplos cadastrados no sistema web.
 * Permite filtrar os resultados utilizando os parâmetros de consulta (query params).
 * @param {string} nome.query
 * @param {boolean} estado.query
 * @param {number} preco.query
 * @returns 201 - Registros encontrados com sucesso!
 * @returns 400 - Dados inválidos ou campos obriga´torios não inseridos
 * @returns 500 - Erro interno ao salvar
 */



export const buscarTodos = async (req, res) => {
    try {
        const registros = await ExemploModel.buscarTodos(req.query);

        if (!registros || registros.length === 0) {
            return res.status(400).json({ message: 'Nenhum registro encontrado.' });
        }

        return res.status(200).json(registros);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        return res.status(500).json({ error: 'Erro ao buscar registros.' });
    }
};

/**
 * GET /api/exemplos/{id}
 * @tag Exemplos
 * @summary Busca um registro de exemplo por id
 * @description Esse endpoint é responsável por buscar um exemplo específico pelo seu ID
 * @param {integer} id.path.required
 * @param {string} nome.query
 * @param {boolean} estado.query
 * @param {number} preco.query
 * @returns 201 - Registro encontradoo com sucesso!
 * @returns 400 - ID inválido
 * @returns 404 - Registro de exemplo não encontrado
 * @returns 500 - Erro interno ao salvar
 */


export const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const exemplo = await ExemploModel.buscarPorId(parseInt(id));

        if (!exemplo) {
            return res.status(404).json({ error: 'Registro não encontrado.' });
        }

        return res.status(200).json({ data: exemplo });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        return res.status(500).json({ error: 'Erro ao buscar registro.' });
    }
};

/**
 * @typedef {object} ReqBodyExemplo2
 * @property {string} nome
 * @property {boolean} estado
 * @property {number} preco
 */

/**
 * PUT /api/exemplos/{id}
 * @tag Exemplos
 * @summary Atualiza um registro de exemplo por id
 * @description Esse endpoint é responsável por atualizar um registro específico de exemplo
 * @param {ReqBodyExemplo2} request.body.required
 * @param {integer} id.path.required
 * @returns 201 - Registro encontradoo com sucesso!
 * @returns 400 - ID inválido
 * @returns 404 - Registro de exemplo não encontrado
 * @returns 500 - Erro interno ao salvar
 */

export const atualizar = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }

        if (!req.body) {
            return res.status(400).json({ error: 'Corpo da requisição vazio. Envie os dados!' });
        }

        const exemplo = await ExemploModel.buscarPorId(parseInt(id));

        if (!exemplo) {
            return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
        }

        if (req.body.nome !== undefined) {
            exemplo.nome = req.body.nome;
        }
        if (req.body.estado !== undefined) {
            exemplo.estado = req.body.estado;
        }
        if (req.body.preco !== undefined) {
            exemplo.preco = parseFloat(req.body.preco);
        }

        const data = await exemplo.atualizar();

        return res.status(200).json({ message: `O registro "${data.nome}" foi atualizado com sucesso!`, data });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        return res.status(500).json({ error: 'Erro ao atualizar registro.' });
    }
};

/**
 * DELETE /api/exemplos/{id}
 * @tag Exemplos
 * @summary Busca um registro de exemplo por id e o deleta
 * @description Esse endpoint é responsável por deletar um exemplo específico pelo seu ID
 * @param {integer} id.path.required
 * @returns 201 - Registro encontradoo com sucesso!
 * @returns 400 - ID inválido
 * @returns 404 - Registro de exemplo não encontrado
 * @returns 500 - Erro interno ao salvar
 */

export const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }

        const exemplo = await ExemploModel.buscarPorId(parseInt(id));

        if (!exemplo) {
            return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        }

        await exemplo.deletar();

        return res.status(200).json({ message: `O registro "${exemplo.nome}" foi deletado com sucesso!`, deletado: exemplo });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        return res.status(500).json({ error: 'Erro ao deletar registro.' });
    }
};
