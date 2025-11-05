-- Criação da tabela de tickets seguindo a nomenclatura utilizada em test_cases.json
CREATE TABLE IF NOT EXISTS tickets (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(50) NOT NULL,
    descricao TEXT,
    tipo_cliente VARCHAR(10),
    status VARCHAR(50) DEFAULT 'PENDENTE',
    urgencia_calculada VARCHAR(50) DEFAULT NULL
);
