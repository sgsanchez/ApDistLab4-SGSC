const express = require('express');
const logger = require('../logger');

const router = express.Router();
const users = [
  { id: 1, name: 'Ana Torres' },
  { id: 2, name: 'Luis Perez' },
  { id: 3, name: 'Maria Vega' }
];

function getSessionId(req) {
  return (req.get('x-session-id') || 'anonymous').slice(0, 100);
}

router.get('/', (req, res) => {
  logger.info('Users list requested', { sessionId: getSessionId(req) });
  res.json(users);
});

router.get('/:id', (req, res, next) => {
  const rawId = req.params.id;
  const sessionId = getSessionId(req);
  logger.debug('User lookup requested', { userId: rawId, sessionId });

  if (!/^[1-9]\d*$/.test(rawId)) {
    logger.warn('Invalid user ID', { userId: rawId, sessionId });
    return res.status(400).json({ error: 'El ID debe ser un entero positivo.' });
  }

  const id = Number(rawId);
  if (id === 99) {
    const error = new Error('Error simulado para el usuario 99.');
    error.status = 500;
    error.sessionId = sessionId;
    return next(error);
  }

  const user = users.find((item) => item.id === id);
  if (!user) {
    logger.warn('User not found', { userId: id, sessionId });
    return res.status(404).json({ error: 'Usuario no encontrado.' });
  }

  return res.json(user);
});

module.exports = router;