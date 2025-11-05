import { jest } from '@jest/globals';

jest.mock('../models/ticketModel.js', () => ({
  __esModule: true,
  createTicket: jest.fn(),
  getTicketsByStatus: jest.fn(),
  updateTicketUrgencia: jest.fn()
}));

import {
  createTicket as mockCreateTicket,
  getTicketsByStatus as mockGetTicketsByStatus,
  updateTicketUrgencia as mockUpdateTicketUrgencia
} from '../models/ticketModel.js';

import { criarTicket, processarTickets } from './ticketService.js';

describe('ticketService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('criarTicket', () => {
    it('chama createTicket e retorna o ticket criado', async () => {
      const input = { titulo: 'Teste', descricao: 'desc', tipo_cliente: 'BASICO' };
      const saved = { id: 42, ...input, status: 'PENDENTE' };
      mockCreateTicket.mockResolvedValueOnce(saved);

      const res = await criarTicket(input);

      expect(mockCreateTicket).toHaveBeenCalledWith(input);
      expect(res).toEqual(saved);
    });

    it('propaga erro quando createTicket falha', async () => {
      mockCreateTicket.mockRejectedValueOnce(new Error('db error'));
      await expect(criarTicket({})).rejects.toThrow('db error');
    });
  });

  describe('processarTickets', () => {
    it('processa tickets pendentes e atualiza urgência corretamente', async () => {
      const pendentes = [
        { id: 1, descricao: 'o sistema está offline e não funciona', tipo_cliente: 'PREMIUM' }, // CRITICA -> CRITICA (PREMIUM)
        { id: 2, descricao: 'erro na API', tipo_cliente: 'BASICO' },                         // ALTAS -> ALTA -> MEDIA (BASICO)
        { id: 3, descricao: 'preciso de ajuda, dúvida', tipo_cliente: 'GRATUITO' }            // MEDIAS -> MEDIA -> BAIXA (GRATUITO)
      ];
      mockGetTicketsByStatus.mockResolvedValueOnce(pendentes);
      mockUpdateTicketUrgencia.mockImplementation(async (id, urgencia_calculada) => ({ id, urgencia_calculada }));

      const results = await processarTickets();

      expect(mockGetTicketsByStatus).toHaveBeenCalledWith('PENDENTE');
      expect(mockUpdateTicketUrgencia).toHaveBeenCalledTimes(3);
      expect(mockUpdateTicketUrgencia).toHaveBeenNthCalledWith(1, 1, 'CRITICA');
      expect(mockUpdateTicketUrgencia).toHaveBeenNthCalledWith(2, 2, 'MEDIA');
      expect(mockUpdateTicketUrgencia).toHaveBeenNthCalledWith(3, 3, 'BAIXA');

      expect(results).toEqual([
        { id: 1, urgencia_calculada: 'CRITICA' },
        { id: 2, urgencia_calculada: 'MEDIA' },
        { id: 3, urgencia_calculada: 'BAIXA' }
      ]);
    });

    it('retorna array vazio quando não há pendentes', async () => {
      mockGetTicketsByStatus.mockResolvedValueOnce([]);
      const res = await processarTickets();
      expect(res).toEqual([]);
      expect(mockUpdateTicketUrgencia).not.toHaveBeenCalled();
    });

    it('propaga erro quando getTicketsByStatus falha', async () => {
      mockGetTicketsByStatus.mockRejectedValueOnce(new Error('fail'));
      await expect(processarTickets()).rejects.toThrow('fail');
    });
  });
});