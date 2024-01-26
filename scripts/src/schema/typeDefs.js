const typeDefs = async (env, schemaFile) => {
  
    if (env.SCHEMAS_BUCKET != undefined) {
        const object = await env.SCHEMAS_BUCKET.get(schemaFile);
        let text = await new Response(object.body).text();
        return text;
    } else {
        return (await fetch("https://storage.googleapis.com/stuff-bucket-schemas/graphql_schema.json")).text();
    }
  
}

export default typeDefs;


// const typeDefs = `
// #graphql

// type PokemonSprites {
//   front_default: String!
//   front_shiny: String!
//   front_female: String!
//   front_shiny_female: String!
//   back_default: String!
//   back_shiny: String!
//   back_female: String!
//   back_shiny_female: String!
// }
// type Pokemon {
//   id: ID!
//   name: String!
//   height: Int!
//   weight: Int!
//   sprites: PokemonSprites!
// }
// type Query {
//   pokemon(id: ID!): Pokemon
//   ecomm: String
// }
// `

// export default typeDefs;
