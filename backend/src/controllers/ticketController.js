import { criarTicket, processarTickets } from "../services/ticketService.js";
import { getTicketsByStatus } from "../models/ticketModel.js";

/**
 * Controlador para criar um novo ticket
 */
export async function postTicket(req, res) {
  try {
    const novo = await criarTicket(req.body);
    // Adiciona o novo ticket à lista de tickets e retorna 201
    res.status(201).json(novo);
  } catch (err) {
    // Retorna erro de servidor e a mensagem
    res.status(500).json({ erro: err.message });
  }
}

/**
 * Controlador pra retornar itens pendentes
 */
export async function getPendentes(req, res) {
  const data = await getTicketsByStatus("PENDENTE");
  res.json(data);
}

/**
 * Controlador pra retornar itens classificados
 */
export async function getClassificados(req, res) {
  const data = await getTicketsByStatus("CLASSIFICADO");
  res.json(data);
}

/**
 * Controlador para processar tickets
 */
export async function processar(req, res) {
  try {
    const result = await processarTickets();
    // Em caso de sucesso, retorna a lista de processados
    res.json({ processados: result.length, tickets: result });
  } catch (err) {
    // Em caso de erro, retorna 500 e a mensagem
    res.status(500).json({ erro: err.message });
  }
}
