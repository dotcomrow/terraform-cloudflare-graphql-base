import { makeExecutableSchema } from '@graphql-tools/schema';
import { buildTypeDefs } from './buildTypes';
import { buildResolvers } from './buildResolvers';

const schema = makeExecutableSchema({
  typeDefs: buildTypeDefs(),
  resolvers: buildResolvers()
});

export default schema;
