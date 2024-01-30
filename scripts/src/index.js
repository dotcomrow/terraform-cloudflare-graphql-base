import { createYoga, createSchema } from "graphql-yoga";
import { serializeError } from "serialize-error";
import resolvers from "./resolvers/resolvers.js";
import loadFileFromBucket from "./schema/loadFileFromBucket.js";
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
      var schemaString = await loadFileFromBucket(env, 'graphql_schema.json');
      var schemaObj = buildClientSchema(JSON.parse(schemaString));
      var sdlString = printSchema(schemaObj);

      schema = makeExecutableSchema({
        typeDefs: sdlString,
        resolvers: resolvers.resolvers,
        context: env,
      });
    }

    let merged = {...env, ...env.CONFIG};

    if (!yoga) {
      yoga = createYoga({
        schema,
        context: env,
        logging: 'debug',
        cors: {
          origin: env.CORS_DOMAINS,
          credentials: true,
          methods: ['POST']
        }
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
