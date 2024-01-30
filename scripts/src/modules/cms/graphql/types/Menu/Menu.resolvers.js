import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import {value} from '../../../../../evershop/postgres-query-builder/index.js';
import buildUrl from '../../../../../evershop/router/buildUrl.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Query: {
    menu: async (root, _, env) => {
      const query = select(env, 'name')
        .limit(0, 1000)
        .select('uuid')
        .select('request_path')
        .select('url_key')
        .from('category', 'cat');
      query
        .leftJoin('category_description', 'des')
        .on('cat.category_id', '=', 'des.category_description_category_id');
      query
        .leftJoin('url_rewrite', 'url')
        .on('url.entity_uuid', '=', 'cat.uuid')
        .and('url.entity_type', '=', value('category'));
      query
        .where('cat.status', '=', true)
        .and('cat.include_in_nav', '=', true)
        .and('des.url_key', 'IS NOT NULL', null)
        .and('des.url_key', '!=', '');

      const items = (await query.execute(pool)).map((i) => ({
        name: i.name,
        url: i.request_path || buildUrl('categoryView', { uuid: i.uuid })
      }));

      return { items };
    }
  }
};
