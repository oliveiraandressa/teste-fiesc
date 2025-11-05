// mock do pool (ESM default export)
jest.mock('../config/db.js', () => ({
  __esModule: true,
  default: { query: jest.fn() }
}));

import pool from '../config/db.js';
import { createTicket, getTicketsByStatus, updateTicketUrgencia } from './ticketModel.js';

describe('ticketModel', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createTicket', () => {
    it('deve inserir ticket e retornar o registro criado', async () => {
      const input = { titulo: 'T1', descricao: 'desc', tipo_cliente: 'BASICO' };
      const fakeRow = { id: 10, ...input, status: 'PENDENTE', urgencia_calculada: '' };
      pool.query.mockResolvedValueOnce({ rows: [fakeRow] });

      const res = await createTicket(input);

      expect(pool.query).toHaveBeenCalledTimes(1);
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO tickets'),
        [input.titulo, input.descricao, input.tipo_cliente]
      );
      expect(res).toEqual(fakeRow);
    });

    it('deve propagar erro quando a query falha', async () => {
      pool.query.mockRejectedValueOnce(new Error('db error'));
      await expect(createTicket({ titulo: 'x', descricao: 'y', tipo_cliente: 'PREMIUM' })).rejects.toThrow('db error');
    });
  });

  describe('getTicketsByStatus', () => {
    it('deve retornar lista de tickets para o status informado', async () => {
      const rows = [{ id: 1 }, { id: 2 }];
      pool.query.mockResolvedValueOnce({ rows });

      const res = await getTicketsByStatus('PENDENTE');

      expect(pool.query).toHaveBeenCalledWith(expect.stringContaining('SELECT * FROM tickets'), ['PENDENTE']);
      expect(res).toBe(rows);
    });

    it('deve propagar erro quando a query falha', async () => {
      pool.query.mockRejectedValueOnce(new Error('fail'));
      await expect(getTicketsByStatus('CLASSIFICADO')).rejects.toThrow('fail');
    });
  });

  describe('updateTicketUrgencia', () => {
    it('deve atualizar urgencia_calculada e retornar o ticket atualizado', async () => {
      const updated = { id: 5, urgencia_calculada: 'ALTA', status: 'CLASSIFICADO' };
      pool.query.mockResolvedValueOnce({ rows: [updated] });

      const res = await updateTicketUrgencia(5, 'ALTA');

      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE tickets SET urgencia_calculada'),
        ['ALTA', 5]
      );
      expect(res).toEqual(updated);
    });

    it('deve propagar erro quando a query falha', async () => {
      pool.query.mockRejectedValueOnce(new Error('update fail'));
      await expect(updateTicketUrgencia(99, 'BAIXA')).rejects.toThrow('update fail');
    });
  });
});