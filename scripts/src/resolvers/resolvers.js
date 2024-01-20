export default {
  Query: {
    pokemon: async (_parent, { id }, env) => {
      const result = await fetch(
        new Request(`https://pokeapi.co/api/v2/pokemon/${id}`),
        {
          // @ts-expect-error
          cf: {
            // Always cache this fetch regardless of content type
            // for a max of 1 min before revalidating the resource
            cacheTtl: 50,
            cacheEverything: true,
          },
        }
      );
      return await result.json();
    },
    ecomm: async (_parent, {  }, env) => {
      return await env.bigQueryGraphQLConnector.query(`SELECT * FROM \`bigquery-public-data.google_analytics_sample.ga_sessions_20170801\` LIMIT 1000`);
    },
  },
}