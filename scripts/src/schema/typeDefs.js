import { serializeError } from "serialize-error";
class typeDefs {
  constructor(env) {
    
  }

  async loadTypeDefs(env) {
    const object = await env.SCHEMAS_BUCKET.get('graphql_schema.json');
    console.log(object.body.json());
    return object.body.json();
  }

}

export default typeDefs;
