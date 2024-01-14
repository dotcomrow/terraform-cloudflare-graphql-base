export default {
  Query: {
    pokemon: async (_parent, { id }) => {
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
  },
}