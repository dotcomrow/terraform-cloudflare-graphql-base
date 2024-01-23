import { createYoga, createSchema } from "graphql-yoga";
import { serializeError } from "serialize-error";
import resolvers from "./resolvers/resolvers.js";
import typeDefs from "./schema/typeDefs.js";
import BigQueryGraphQLConnector from "./connector/BigQueryGraphQLConnector.js";
import { GraphQLSchema, 
  GraphQLObjectType,
  GraphQLString, 
  GraphQLInt, 
  GraphQLBoolean,
  introspectionFromSchema,
  buildClientSchema,
  printSchema } from "graphql";
import { makeExecutableSchema } from "graphql-tools";

var schema = undefined;
var yoga = undefined;
var bigQueryGraphQLConnector = undefined;

export default {
  async fetch(request, env, ctx) {
    if (!schema) {
      var defs = new typeDefs(env).loadTypeDefs('graphql_schema.json');
      var schemaString = await defs.loadTypeDefs(env);
      var schemaObj = buildClientSchema(JSON.parse(schemaString));

      var sdlString = printSchema(schemaObj);
      console.log(sdlString);
      schema = makeExecutableSchema({
        typeDefs: sdlString,
        resolvers: resolvers.resolvers,
        context: env,
      });
    }

    if (!yoga) {
      yoga = createYoga({
        schema,
        context: env,
      });
    }

    if (!bigQueryGraphQLConnector) {
      bigQueryGraphQLConnector = new BigQueryGraphQLConnector(env);
    }

    env.bigQueryGraphQLConnector = bigQueryGraphQLConnector;

    try {
      return yoga(request, ctx);
    } catch (e) {
      const responseError = serializeError(e);
      return new Response(JSON.stringify(responseError), {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      });
    }
  },
};
