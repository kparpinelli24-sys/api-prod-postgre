const { Pool } = require('pg');

// Pool gerencia múltiplas conexões simultâneas
// Muito mais eficiente que uma única conexão
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Api-produtos',
  password: 'senai',
  port: 5432,         // Porta padrão do PostgreSQL
});

// Testar conexão ao iniciar
pool.connect((erro, client, release) => {
  if (erro) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', erro);
  } else {
    console.log('✅ Conectado ao PostgreSQL!');
    release();  // Devolver a conexão ao pool
  }
});

// Criar tabela automaticamente
const criarTabela = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS produtos (
      id         SERIAL PRIMARY KEY,
      nome       VARCHAR(255)   NOT NULL,
      preco      DECIMAL(10,2)  NOT NULL,
      estoque    INTEGER        NOT NULL,
      categoria  VARCHAR(100)   NOT NULL,
      criado_em  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

criarTabela();

module.exports = pool;
