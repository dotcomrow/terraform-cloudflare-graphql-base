import winston from 'winston';
import path from 'path';
import { CONSTANTS } from '../helpers';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'user-service' },
  transports: [
    // new winston.transports.File({
    //   filename: path.resolve(CONSTANTS.ROOTPATH, '.log/error.log'),
    //   level: 'error'
    // })
  ]
});
// Call exceptions.handle with a transport to handle exceptions
logger.exceptions.handle(
  // new winston.transports.File({
  //   filename: path.resolve(CONSTANTS.ROOTPATH, '.log/exceptions.log')
  // })
);

// eslint-disable-next-line no-multi-assign
export default exports = logger;
