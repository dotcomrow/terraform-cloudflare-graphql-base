import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import ProductCollection from '../../../services/ProductCollection.js';
import { getProductsByCollectionBaseQuery }  from '../../../services/getProductsByCollectionBaseQuery.js';
import { getCollectionsBaseQuery } from '../../../services/getCollectionsBaseQuery.js';
import CollectionCollection from '../../../services/CollectionCollection.js';

export default {
  Query: {
    collection: async (_, { code }, env) => {
      const query = select(env).from('collection');
      query.where('code', '=', code);
      const result = await query.load();
      return result ? camelCase(result) : null;
    },
    collections: async (_, { filters = [] }, context) => {
      const query = getCollectionsBaseQuery(context);
      const root = new CollectionCollection(query);
      const user = context.user;
      await root.init({}, { filters }, {user,context });
      return root;
    }
  },
  Collection: {
    products: async (collection, { filters = [] }, context) => {
      const query = getProductsByCollectionBaseQuery(collection.collectionId, context);
      const root = new ProductCollection(query);
      const user = context.user;
      await root.init(collection, { filters }, { user,context });
      return root;
    }
  },
  Product: {
    collections: async (product, _, env) => {
      const query = getCollectionsBaseQuery(env);
      query
        .leftJoin('product_collection')
        .on(
          'collection.collection_id',
          '=',
          'product_collection.collection_id'
        );
      query.where('product_id', '=', product.productId);
      return (await query.execute()).map((row) => camelCase(row));
    }
  }
};
