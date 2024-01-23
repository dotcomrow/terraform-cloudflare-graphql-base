class typeDefs {
  constructor(env) {
    
  }

  async loadTypeDefs(env, schemaFile) {
    const object = await env.SCHEMAS_BUCKET.get(schemaFile);
    let text = await new Response(object.body).text();
    return text;
  }

}

export default typeDefs;
