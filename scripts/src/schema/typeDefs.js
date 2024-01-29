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