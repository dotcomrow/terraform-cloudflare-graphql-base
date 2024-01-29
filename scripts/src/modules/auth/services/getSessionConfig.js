import pool from '@evershop/evershop/src/lib/postgres/connection';
import getConfig from '@evershop/evershop/src/lib/util/getConfig';
import sessionStorage from 'connect-pg-simple';
import session from 'express-session';

export const getSessionConfig = (cookieSecret) => {
  const sess = {
    store: new (sessionStorage(session))({
      pool
    }),
    secret: cookieSecret,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000
    },
    resave: getConfig(env,'system.session.resave', false),
    saveUninitialized: getConfig(env,'system.session.saveUninitialized', false)
  };

  return sess;
};
