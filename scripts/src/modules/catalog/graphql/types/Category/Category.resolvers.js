import {execute} from '../../../../../evershop/postgres-query-builder/index.js';
import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import buildUrl from '../../../../../evershop/router/buildUrl.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import { getProductsByCategoryBaseQuery } from '../../../services/getProductsByCategoryBaseQuery.js';
import { getFilterableAttributes } from '../../../services/getFilterableAttributes.js';
import ProductCollection from '../../../services/ProductCollection.js';
import { getCategoriesBaseQuery } from '../../../services/getCategoriesBaseQuery.js';
import CategoryCollection from '../../../services/CategoryCollection.js';

export default {
  Query: {
    category: async (_, { id }, env) => {
      const query = select(env).from('category');
      query
        .leftJoin('category_description')
        .on(
          'category_description.category_description_category_id',
          '=',
          'category.category_id'
        );
      query.where('category_id', '=', id);
      const result = await query.load();
      return result ? camelCase(result) : null;
    },
    categories: async (_, { filters = [] }, context) => {
      const query = getCategoriesBaseQuery(context);
      const root = new CategoryCollection(query);
      const user = context.user;
      await root.init({}, { filters }, { user,context });
      return root;
    }
  },
  Category: {
    products: async (category, { filters = [] }, context) => {
      const query = await getProductsByCategoryBaseQuery(
        category.categoryId,
        !user,
        context
      );
      const root = new ProductCollection(query);
      const user = context.user
      await root.init(category, { filters }, { user,context });
      return root;
    },
    availableAttributes: async (category) => {
      const results = await getFilterableAttributes(category.categoryId);
      return results;
    },
    priceRange: async (category, _, env) => {
      const query = await getProductsByCategoryBaseQuery(
        category.categoryId,
        true
      );
      query
        .select(env,'MIN(product.price)', 'min')
        .select(env,'MAX(product.price)', 'max');
      const result = await query.load();
      return {
        min: result.min || 0,
        max: result.max || 0
      };
    },
    url: async (category, _, env) => {
      // Get the url rewrite for this category
      const urlRewrite = await select(env)
        .from('url_rewrite')
        .where('entity_uuid', '=', category.uuid)
        .and('entity_type', '=', 'category')
        .load();
      if (!urlRewrite) {
        return buildUrl('categoryView', { uuid: category.uuid });
      } else {
        return urlRewrite.request_path;
      }
    },
    image: (category) => {
      const { image, name } = category;
      if (!image) {
        return null;
      } else {
        return {
          alt: name,
          url: image
        };
      }
    },
    children: async (category, _, env) => {
      const query = select(env).from('category');
      query
        .leftJoin('category_description', 'des')
        .on(
          'des.category_description_category_id',
          '=',
          'category.category_id'
        );
      query.where('category.parent_id', '=', category.categoryId);
      const results = await query.execute();
      return results.map((row) => camelCase(row));
    },
    path: async (category, _, env) => {
      const query = await execute(env,
        pool,
        `WITH RECURSIVE category_path AS (
          SELECT category_id, parent_id, 1 AS level
          FROM category
          WHERE category_id = ${category.categoryId}
          UNION ALL
          SELECT c.category_id, c.parent_id, cp.level + 1
          FROM category c
          INNER JOIN category_path cp ON cp.parent_id = c.category_id
        )
        SELECT category_id FROM category_path ORDER BY level DESC`
      );
      const categories = query.rows;
      // Loop the categories and load the category description
      return Promise.all(
        categories.map(async (c) => {
          const query = select(env).from('category');
          query
            .leftJoin('category_description', 'des')
            .on(
              'des.category_description_category_id',
              '=',
              'category.category_id'
            );
          query.where('category.category_id', '=', c.category_id);
          return camelCase(await query.load(pool));
        })
      );
    },
    parent: async (category, _, env) => {
      if (!category.parentId) {
        return null;
      }
      const query = select(env).from('category');
      query
        .leftJoin('category_description', 'des')
        .on(
          'des.category_description_category_id',
          '=',
          'category.category_id'
        );
      query.where('category.category_id', '=', category.parentId);
      return camelCase(await query.load(pool));
    }
  },
  Product: {
    category: async (product, _, env) => {
      if (!product.categoryId) {
        return null;
      } else {
        const categoryQuery = getCategoriesBaseQuery();
        categoryQuery.where('category_id', '=', product.categoryId);
        const category = await categoryQuery.load(env);
        return camelCase(category);
      }
    }
  }
};
