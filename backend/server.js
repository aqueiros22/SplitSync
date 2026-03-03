require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

// Configuração do Socket.io
const io = new Server(server, {
  cors: { origin: "http://localhost:5174" }
});

app.use(cors());
app.use(express.json());

// Injetar o io nas rotas para podermos usar o tempo real lá dentro
app.set('socketio', io);

// Ligar ao MongoDB (Contentor Docker)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('SplitSync ligado ao MongoDB no Docker!'))
  .catch(err => console.error('Erro ao ligar ao MongoDB:', err));

// Importar Rotas (Vamos criar estas rotas a seguir)
const expenseRoutes = require('./routes/expenseRoutes');
app.use('/api/expenses', expenseRoutes);

io.on('connection', (socket) => {
  console.log('Utilizador ligado ao Socket:', socket.id);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});