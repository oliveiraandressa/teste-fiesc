import express from "express";
import { postTicket, getPendentes, getClassificados, processar } from "../controllers/ticketController.js";

// Define as rotas para gerenciamento de tickets
const router = express.Router();
router.get('/', (req, res) => res.json({ message: 'Bem vindo!' }));
router.post("/tickets", postTicket);
router.get("/tickets/pendentes", getPendentes);
router.get("/tickets/classificados", getClassificados);
router.get("/tickets/processar", processar);

export default router;
