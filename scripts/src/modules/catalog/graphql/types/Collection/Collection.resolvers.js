import {select} from '../../../../../evershop/postgres-query-builder/index.js';
import camelCase from '../../../../../evershop/util/camelCase.js';
import ProductCollection from '../../../services/ProductCollection.js';
import { getProductsByCollectionBaseQuery }  from '../../../services/getProductsByCollectionBaseQuery.js';
import { getCollectionsBaseQuery } from '../../../services/getCollectionsBaseQuery.js';
import CollectionCollection from '../../../services/CollectionCollection.js';

export default {
  Query: {
    collection: async (_, { code }, { pool }) => {
      const query = select().from('collection');
      query.where('code', '=', code);
      const result = await query.load(pool);
      return result ? camelCase(result) : null;
    },
    collections: async (_, { filters = [] }) => {
      const query = getCollectionsBaseQuery();
      const root = new CollectionCollection(query);
      await root.init({}, { filters });
      return root;
    }
  },
  Collection: {
    products: async (collection, { filters = [] }, { user }) => {
      const query = getProductsByCollectionBaseQuery(collection.collectionId);
      const root = new ProductCollection(query);
      await root.init(collection, { filters }, { user });
      return root;
    }
  },
  Product: {
    collections: async (product, _, { pool }) => {
      const query = getCollectionsBaseQuery();
      query
        .leftJoin('product_collection')
        .on(
          'collection.collection_id',
          '=',
          'product_collection.collection_id'
        );
      query.where('product_id', '=', product.productId);
      return (await query.execute(pool)).map((row) => camelCase(row));
    }
  }
};
