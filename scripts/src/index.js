import { createYoga, createSchema } from "graphql-yoga";
import { serializeError } from "serialize-error";
import resolvers from "./resolvers/resolvers.js";
import typeDefs from "./schema/typeDefs.js";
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

export default {
  async fetch(request, env, ctx) {
    if (!schema) {
      var schemaString = await new typeDefs().loadTypeDefs(env, 'graphql_schema.json');
      // var schemaString = await defs.loadTypeDefs(env);
      var schemaObj = buildClientSchema(JSON.parse(schemaString));

      var sdlString = printSchema(schemaObj);
      console.log(sdlString);
      schema = makeExecutableSchema({
        typeDefs: typeDefs,
        resolvers: resolvers.resolvers,
        // resolvers: resolvers,
        context: env,
      });
    }

    if (!yoga) {
      yoga = createYoga({
        schema,
        context: env,
        logging: 'debug'
      });
    }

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
