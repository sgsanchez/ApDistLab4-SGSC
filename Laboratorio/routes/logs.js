const express = require('express');
const { summarizeLatestLog } = require('../utils/logReader');
const logger = require('../logger');

const router = express.Router();

router.get('/resumen', (req, res, next) => {
  try {
    const summary = summarizeLatestLog();
    if (!summary) {
      logger.warn('Log summary requested before an application log exists');
      return res.status(404).json({ error: 'Todavia no hay archivos de log para analizar.' });
    }

    return res.json(summary);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;