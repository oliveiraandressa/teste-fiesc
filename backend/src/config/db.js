import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pg;
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://user:testeFiesc@db:5432/tickets';

// Cria uma pool de conexões com o banco de dados PostgreSQL
const pool = new Pool({
  connectionString: DATABASE_URL
});

export default pool;
