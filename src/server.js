const {
  startClearExpiredPasswordResetTokensJob,
} = require('./shared/jobs/clear-expired-password-reset-tokens.job');
const http = require('http');
const socketIo = require('socket.io');

const app = require('./app');
const db = require('./shared/database/database');

const PORT = 3000;

startClearExpiredPasswordResetTokensJob();

const server = http.Server(app);
const io = socketIo(server);

app.set('io', io);

async function testDatabaseConnection() {
  try {
    await db.raw('select 1');
    console.log('✔ Banco de dados conectado com sucesso');
  } catch (error) {
    console.error('✖ Erro ao conectar no banco:', error.message);
    process.exit(1);
  }
}

async function startServer() {
  await testDatabaseConnection();

  server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

startServer();
