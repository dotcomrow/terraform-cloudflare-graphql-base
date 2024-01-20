import { BigQuery } from "@google-cloud/bigquery";

class typeDefs {
  constructor(env) {
    
  }

  async loadTypeDefs(env) {
    const fileName = 'graphql_schema.json';

    // Downloads the file
    const object = await env.SCHEMAS_BUCKET.get(fileName);
    console.log(object.body);
    return object.body;
  }

}

export default typeDefs;
