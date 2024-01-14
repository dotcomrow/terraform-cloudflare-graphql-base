import { createYoga, createSchema } from "graphql-yoga";
import {serializeError} from 'serialize-error';
import resolvers from './resolvers.js';
import typeDefs from './typeDefs.js';

const schema = createSchema({
  typeDefs: typeDefs,
  resolvers: resolvers
});

const yoga = createYoga({
  schema,
  graphiql: {
    defaultQuery: /* GraphQL */ `
      query samplePokeAPIquery {
        pokemon: pokemon(id: 1) {
          id
          name
          height
          weight
          sprites {
            front_shiny
            back_shiny
          }
        }
      }
    `,
  },
});

export default {
  async fetch(request, env, ctx) {
     try {
       return yoga(request, ctx)
     } catch (e) {
       const responseError = serializeError(e)
       return new Response(JSON.stringify(responseError), {
         status: 500,
         headers: {
           'Content-Type': 'application/json'
         }
       })
     }
  }
}