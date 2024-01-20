import { BigQuery } from "@google-cloud/bigquery";

class typeDefs {
  constructor(env) {
    const options = {

        credentials: env.GOOGLE_CREDENTIALS,
        projectId: env.GOOGLE_PROJECT_ID,
    };
    this.bigQuery = new BigQuery(options);

  }

  async loadTypeDefs() {
    const fileName = 'graphql_schema.json';

    const options = {
      destination: fileName,
    };

    // Downloads the file
    const object = await env.SCHEMAS_BUCKET.get(filename);
    console.log(object);
    return object.body;
  }

}

export default typeDefs;
