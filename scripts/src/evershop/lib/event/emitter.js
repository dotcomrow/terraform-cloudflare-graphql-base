import { insert } from '../../postgres-query-builder';
import pool from '../../lib/postgres/connection';

export const emit = async function emit(name, data) {
  await insert('event')
    .given({
      name,
      data
    })
    .execute(pool);
};
