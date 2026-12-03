const express = require('express');
const logger = require('./logger');
const morganMiddleware = require('./logger/morganMiddleware');
const usersRouter = require('./routes/users');
const logsRouter = require('./routes/logs');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(morganMiddleware);

app.get('/', (req, res) => {
  logger.info('Root endpoint requested', {
    sessionId: (req.get('x-session-id') || 'anonymous').slice(0, 100)
  });
  res.json({ message: 'API de manejo de logs activa.' });
});

app.use('/users', usersRouter);
app.use('/logs', logsRouter);

app.use((req, res) => {
  logger.warn('Route not found', {
    method: req.method,
    url: req.originalUrl,
    sessionId: (req.get('x-session-id') || 'anonymous').slice(0, 100)
  });
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

app.use((error, req, res, next) => {
  logger.error('Request failed', {
    method: req.method,
    url: req.originalUrl,
    sessionId: error.sessionId || (req.get('x-session-id') || 'anonymous').slice(0, 100),
    error: error.stack || error.message
  });
  res.status(error.status || 500).json({ error: error.message || 'Error interno del servidor.' });
});

if (require.main === module) {
  app.listen(port, () => {
    logger.info(`Server listening on port ${port}`);
  });
}

module.exports = app;