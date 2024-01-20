class typeDefs {
  constructor(env) {
    
  }

  async loadTypeDefs(env) {
    const object = await env.SCHEMAS_BUCKET.get('graphql_schema.json');
    let text = await new Response(object.body).json();
    console.log(text);
    return text;
  }

}

export default typeDefs;
