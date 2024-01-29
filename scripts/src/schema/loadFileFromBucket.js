const loadFileFromBucket = async (env, schemaFile) => {
  
    if (env.SCHEMAS_BUCKET != undefined) {
        const object = await env.SCHEMAS_BUCKET.get(schemaFile);
        let text = await new Response(object.body).text();
        return text;
    } else {
        if (schemaFile == "graphql_schema.json")
            return (await fetch("https://storage.googleapis.com/stuff-bucket-schemas/graphql_schema.json")).text();
        if (schemaFile == "graphql_schema_admin.json")
            return (await fetch("https://storage.googleapis.com/stuff-bucket-schemas/graphql_schema_admin.json")).text();
        if (schemaFile == "config.json")
            return (await fetch("https://storage.googleapis.com/stuff-bucket-schemas/config.json")).text();
    }
  
}

export default loadFileFromBucket;