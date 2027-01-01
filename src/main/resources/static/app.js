import { createLogger, format, transports } from 'winston';

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.json()
  ),
  transports: [
    new transports.Console({ format: format.combine(format.colorize(), format.simple()) })
  ]
});

// Usage example
logger.info('User logged in', { username: 'john_doe' });
logger.error('Database connection failed', { error: 'Connection refused' });