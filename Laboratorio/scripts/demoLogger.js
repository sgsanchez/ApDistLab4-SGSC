const logger = require('../logger');

logger.info('Mensaje informativo de prueba', { etapa: 'PARTE 2' });
logger.debug('Mensaje de depuracion', { etapa: 'PARTE 2' });
logger.warn('Mensaje de advertencia', { etapa: 'PARTE 2' });
logger.error('Mensaje de error controlado', { etapa: 'PARTE 2' });

setTimeout(() => {
  logger.info('Prueba finalizada', { etapa: 'PARTE 2' });
  setTimeout(() => process.exit(0), 200);
}, 200);
