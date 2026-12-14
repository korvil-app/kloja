-- K.L em SQL — memória e registros do foco: loja: produtos, pedidos e vendas
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'K.L',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do K.L');
SELECT * FROM registros WHERE ia = 'K.L';
