import { BigQuery } from '@google-cloud/bigquery';

class BigQueryGraphQLConnector {
  constructor(env) {
    const options = {
        credentials: env.GOOGLE_CREDENTIALS,
        projectId: env.GOOGLE_PROJECT_ID,
    };
    this.bigQuery = new BigQuery(options);
  }

  async query(queryString) {
    const options = {
      query: queryString,
      location: 'US',
    };

    const [job] = await this.bigQuery.createQueryJob(options);
    const [rows] = await job.getQueryResults();

    return rows;
  }
}

export default BigQueryGraphQLConnector;