import { createTicket, getTicketsByStatus, updateTicketUrgencia } from "../models/ticketModel.js";

const palavras = {
  CRITICAS: ["parado", "offline", "não funciona", "down", "fora do ar"],
  ALTAS: ["erro", "bug", "lento", "lentidão", "falha de acesso"],
  MEDIAS: ["dúvida", "como fazer", "ajuda", "orientação"],
};

/**
 * Detecta o impacto do ticket com base na descrição.
 * @param {string} descricao - Descrição do ticket.
 * @returns {string} - Impacto detectado: "CRITICA", "ALTA", "MEDIA" ou "BAIXA".
 */
function detectarImpacto(descricao) {
  const desc = descricao.toLowerCase();
  if (palavras.CRITICAS.some(p => desc.includes(p))) return "CRITICA";
  if (palavras.ALTAS.some(p => desc.includes(p))) return "ALTA";
  if (palavras.MEDIAS.some(p => desc.includes(p))) return "MEDIA";
  return "BAIXA";
}

/**
 * Calcula a urgência do ticket com base no tipo de cliente e impacto.
 * @param {string} tipo - Tipo do cliente: "PREMIUM", "BASICO" ou "GRATUITO".
 * @param {string} impacto - Impacto do ticket: "CRITICA", "ALTA", "MEDIA" ou "BAIXA".
 * @returns {string} - Urgência calculada: "CRITICA", "ALTA", "MEDIA" ou "BAIXA".
 */
function calcularUrgencia(tipo, impacto) {
  const matriz = {
    PREMIUM: { CRITICA: "CRITICA", ALTA: "ALTA", MEDIA: "MEDIA", BAIXA: "MEDIA" },
    BASICO: { CRITICA: "ALTA", ALTA: "MEDIA", MEDIA: "BAIXA", BAIXA: "BAIXA" },
    GRATUITO: { CRITICA: "MEDIA", ALTA: "BAIXA", MEDIA: "BAIXA", BAIXA: "BAIXA" },
  };
  return matriz[tipo][impacto];
}

/**
 * Cria um novo ticket.
 * @param {Object} data - Dados do ticket.
 * @returns {Promise<Object>} - Ticket criado.
 */
export async function criarTicket(data) {
  return await createTicket(data);
}

/**
 * Processa a fila de tickets pendentes
 * @returns {Promise<Array>} - Lista de tickets processados.
 */
export async function processarTickets() {
  const pendentes = await getTicketsByStatus("PENDENTE");
  const resultados = [];

  for (const p of pendentes) {
    const impacto = detectarImpacto(p.descricao);
    const urgencia_calculada = calcularUrgencia(p.tipo_cliente, impacto);
    const atualizado = await updateTicketUrgencia(p.id, urgencia_calculada);
    resultados.push(atualizado);
  }

  return resultados;
}
