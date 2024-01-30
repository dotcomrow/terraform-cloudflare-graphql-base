/* eslint-disable import/no-extraneous-dependencies */
import Pool from 'pg';

import fs from 'fs';
import getConfig from '../../util/getConfig.js';

// Use env for the database connection, maintain the backward compatibility
const connectionSetting = {
  host: process.env.DB_HOST || getConfig(env,'system.database.host'),
  port: process.env.DB_PORT || getConfig(env,'system.database.port'),
  user: process.env.DB_USER || getConfig(env,'system.database.user'),
  password: process.env.DB_PASSWORD || getConfig(env,'system.database.password'),
  database: process.env.DB_NAME || getConfig(env,'system.database.database'),
  max: 20
};

// Support SSL
const sslMode = process.env.DB_SSLMODE || getConfig(env,'system.database.ssl_mode');
switch (sslMode) {
  case 'disable': {
    connectionSetting.ssl = false;
    break;
  }
  case 'require':
  case 'prefer':
  case 'verify-ca':
  case 'verify-full': {
    const ssl = {
      rejectUnauthorized: true
    };
    const ca = process.env.DB_SSLROOTCERT;
    if (ca) {
      ssl.ca = fs.readFileSync(ca).toString();
    }
    const cert = process.env.DB_SSLCERT;
    if (cert) {
      ssl.cert = fs.readFileSync(cert).toString();
    }
    const key = process.env.DB_SSLKEY;
    if (key) {
      ssl.key = fs.readFileSync(key).toString();
    }
    connectionSetting.ssl = ssl;
    break;
  }
  case 'no-verify': {
    connectionSetting.ssl = {
      rejectUnauthorized: false
    };
    break;
  }
  default: {
    connectionSetting.ssl = false;
    break;
  }
}

const pool = new Pool(connectionSetting);
// Set the timezone
pool.on('connect', (client) => {
  const timeZone = getConfig(env,'shop.timezone', 'UTC');
  client.query(`SET TIMEZONE TO "${timeZone}";`);
});

async function getConnection() {
  // eslint-disable-next-line no-return-await
  return await pool.connect();
}

// eslint-disable-next-line no-multi-assign
export default exports = { pool, getConnection };
