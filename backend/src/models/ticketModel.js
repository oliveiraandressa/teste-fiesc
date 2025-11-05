import pool from "../config/db.js";

/**
 * Cria um novo ticket no banco de dados
 * @param {Object} ticket - Os dados do ticket a ser criado
 * @returns {Promise<Object>} - O ticket criado
 */
export async function createTicket({ titulo, descricao, tipo_cliente }) {
    const result = await pool.query(
        "INSERT INTO tickets (titulo, descricao, tipo_cliente, status, urgencia_calculada) VALUES ($1, $2, $3, 'PENDENTE', '') RETURNING *",
        [titulo, descricao, tipo_cliente]
    );
    return result.rows[0];
}

/**
 * Obtém todos os tickets com o status especificado
 * @param {string} status - O status dos tickets a serem buscados
 * @returns {Promise<Array>} - Uma lista de tickets com o status especificado
 */
    export async function getTicketsByStatus(status) {
    const result = await pool.query("SELECT * FROM tickets WHERE status = $1", [status]);
    return result.rows;
}

/**
 * Atualiza a urgência de um ticket no banco de dados
 * @param {number} id 
 * @param {string} urgencia_calculada 
 * @returns {Promise<Object>} - O ticket atualizado
 */
export async function updateTicketUrgencia(id, urgencia_calculada) {
    const result = await pool.query(
        "UPDATE tickets SET urgencia_calculada = $1, status = 'CLASSIFICADO' WHERE id = $2 RETURNING *",
        [urgencia_calculada, id]
    );
    return result.rows[0];
}
