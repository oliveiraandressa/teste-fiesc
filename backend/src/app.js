import express from "express";
import cors from "cors";
import ticketRoutes from "./routes/ticketRoutes.js";

// Configura o app Express, CORS e rotas
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", ticketRoutes);

export default app;
