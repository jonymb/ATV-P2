require('dotenv').config();
const express = require('express');
const helmet = require('helmet');

const app = express();

app.use(express.json());
app.use(helmet());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API funcionando' });
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Servidor iniciado');
});
