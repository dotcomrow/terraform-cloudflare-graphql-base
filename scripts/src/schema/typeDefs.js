import { serializeError } from "serialize-error";
class typeDefs {
  constructor(env) {
    
  }

  async loadTypeDefs(env) {
    const object = await env.SCHEMAS_BUCKET.get('graphql_schema.json');
    console.log(serializeError(object.body));
    return object.body;
  }

}

export default typeDefs;
