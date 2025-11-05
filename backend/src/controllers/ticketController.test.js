import { jest } from '@jest/globals';

jest.mock('../services/ticketService.js');
jest.mock('../models/ticketModel.js');

import * as ticketService from '../services/ticketService.js';
import * as ticketModel from '../models/ticketModel.js';
import {
  postTicket,
  getPendentes,
  getClassificados,
  processar
} from './ticketController.js';

const makeRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('ticketController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('postTicket', () => {
    it('should return 201 and created ticket on success', async () => {
      const novo = { id: 1, titulo: 't1' };
      ticketService.criarTicket.mockResolvedValueOnce(novo);

      const req = { body: { titulo: 't1' } };
      const res = makeRes();

      await postTicket(req, res);

      expect(ticketService.criarTicket).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(novo);
    });

    it('should return 500 and error message on failure', async () => {
      const err = new Error('fail');
      ticketService.criarTicket.mockRejectedValueOnce(err);

      const req = { body: { titulo: 't1' } };
      const res = makeRes();

      await postTicket(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ erro: err.message });
    });
  });

  describe('getPendentes', () => {
    it('should return pending tickets', async () => {
      const rows = [{ id: 1 }];
      ticketModel.getTicketsByStatus.mockResolvedValueOnce(rows);

      const res = makeRes();
      await getPendentes({}, res);

      expect(ticketModel.getTicketsByStatus).toHaveBeenCalledWith('PENDENTE');
      expect(res.json).toHaveBeenCalledWith(rows);
    });
  });

  describe('getClassificados', () => {
    it('should return classified tickets', async () => {
      const rows = [{ id: 2 }];
      ticketModel.getTicketsByStatus.mockResolvedValueOnce(rows);

      const res = makeRes();
      await getClassificados({}, res);

      expect(ticketModel.getTicketsByStatus).toHaveBeenCalledWith('CLASSIFICADO');
      expect(res.json).toHaveBeenCalledWith(rows);
    });
  });

  describe('processar', () => {
    it('should process tickets and return summary on success', async () => {
      const processed = [{ id: 1 }, { id: 2 }];
      ticketService.processarTickets.mockResolvedValueOnce(processed);

      const res = makeRes();
      await processar({}, res);

      expect(ticketService.processarTickets).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith({ processados: processed.length, tickets: processed });
    });

    it('should return 500 and error message when processing fails', async () => {
      const err = new Error('proc fail');
      ticketService.processarTickets.mockRejectedValueOnce(err);

      const res = makeRes();
      await processar({}, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ erro: err.message });
    });
  });
});