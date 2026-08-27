import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());

// Rota principal - retorna a data e hora atuais
app.get('/', (req, res) => {
  res.json({
    date: new Date().toLocaleDateString('pt-BR'),
    time: new Date().toLocaleTimeString('pt-BR'),
    datetime: new Date().toLocaleString('pt-BR'),
    status: 'API de Data e Hora funcionando!'
  });
});

// Rota específica /datahora (opcional, deixa a API mais clara)
app.get('/datahora', (req, res) => {
  res.json({
    date: new Date().toLocaleDateString('pt-BR'),
    time: new Date().toLocaleTimeString('pt-BR'),
    datetime: new Date().toLocaleString('pt-BR')
  });
});

// Porta dinâmica: o Render define a porta via variável de ambiente
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});