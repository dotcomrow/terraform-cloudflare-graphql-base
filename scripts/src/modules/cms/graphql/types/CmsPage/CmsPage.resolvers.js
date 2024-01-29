import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import buildUrl from '../../../../../evershop/router/buildUrl.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import { getCmsPagesBaseQuery } from '../../../services/getCmsPagesBaseQuery.js';
import CMSPageCollection from '../../../services/CMSPageCollection.js';
import pool from '../../../../../evershop/db/connection.js';

export default {
  Query: {
    cmsPage: async (root, { id }, env) => {
      const query = select(env).from('cms_page');
      query
        .leftJoin('cms_page_description')
        .on(
          'cms_page.cms_page_id',
          '=',
          'cms_page_description.cms_page_description_cms_page_id'
        );
      query.where('cms_page_id', '=', id);

      const page = await query.load(pool);
      return page ? camelCase(page) : null;
    },
    cmsPages: async (_, { filters = [] }, context) => {
      const query = getCmsPagesBaseQuery(context);
      const root = new CMSPageCollection(query);
      await root.init({}, { filters }, context);
      return root;
    }
  },
  CmsPage: {
    url: ({ urlKey }) => buildUrl('cmsPageView', { url_key: urlKey }),
    editUrl: ({ uuid }) => buildUrl('cmsPageEdit', { id: uuid }),
    updateApi: (page) => buildUrl('updateCmsPage', { id: page.uuid }),
    deleteApi: (page) => buildUrl('deleteCmsPage', { id: page.uuid })
  }
};
