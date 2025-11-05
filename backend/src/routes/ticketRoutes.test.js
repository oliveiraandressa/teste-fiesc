import request from 'supertest';
import express from 'express';
import ticketRoutes from './ticketRoutes.js';
import * as ticketController from '../controllers/ticketController.js';

jest.mock('../controllers/ticketController.js');

const app = express();
app.use(express.json());
app.use('/', ticketRoutes);

describe('Ticket Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /', () => {
    it('should return welcome message', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ message: 'Bem vindo!' });
    });
  });

  describe('POST /tickets', () => {
    it('should call postTicket controller', async () => {
      ticketController.postTicket.mockImplementation((req, res) => {
        res.status(201).json({ success: true });
      });

      const response = await request(app)
        .post('/tickets')
        .send({ title: 'Test ticket' });

      expect(response.status).toBe(201);
      expect(ticketController.postTicket).toHaveBeenCalledTimes(1);
    });
  });

  describe('GET /tickets/pendentes', () => {
    it('should call getPendentes controller', async () => {
      ticketController.getPendentes.mockImplementation((req, res) => {
        res.status(200).json([]);
      });

      const response = await request(app).get('/tickets/pendentes');

      expect(response.status).toBe(200);
      expect(ticketController.getPendentes).toHaveBeenCalledTimes(1);
    });
  });

  describe('GET /tickets/classificados', () => {
    it('should call getClassificados controller', async () => {
      ticketController.getClassificados.mockImplementation((req, res) => {
        res.status(200).json([]);
      });

      const response = await request(app).get('/tickets/classificados');

      expect(response.status).toBe(200);
      expect(ticketController.getClassificados).toHaveBeenCalledTimes(1);
    });
  });

  describe('POST /tickets/processar', () => {
    it('should call processar controller', async () => {
      ticketController.processar.mockImplementation((req, res) => {
        res.status(200).json({ processed: true });
      });

      const response = await request(app)
        .get('/tickets/processar')

      expect(response.status).toBe(200);
      expect(ticketController.processar).toHaveBeenCalledTimes(1);
    });
  });
});