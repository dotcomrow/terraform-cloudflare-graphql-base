import { BigQuery } from '@google-cloud/bigquery';

class BigQueryGraphQLConnector {
  constructor(env) {
    const options = {
      credentials: {
        "type": "service_account",
        "project_id": "org-service-accounts-401323",
        "private_key_id": "26711d6db68c7168ee393cdb76deff92f8ebf152",
        "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCvRRlQeD0vNZOj\nm+a8rHiMTZlji6J3GR0WdnP0s4mE/6eLRQFDSY81uMHE7Ls7orDXF8XxNspwWICX\nDiDSRC4xv1EV0HlH9BT/KUOYb17Mykmx9mgR5CwazCCh71MBVkeFHYlG5YEKcpfm\ngb6NkeDkDXkJeFNg9cEmkblZPpi7sObG+nW3AL62RLmSgIANxM7DIbE7NBZmu67S\nCN/kkcd3iiiwo0UlrlcCVYprDjqGgOR91HsnvKXJIRwyNYKUMc/xe2QMLeYySrcV\nuhfTzmNXy4ue0oEiybKBJDvkWcRyuFCgl9uYwtjHeSeC3VWyhl43A7u5Ti+eba7w\n9Yv/RujDAgMBAAECggEATEpRAwBbbYWuHnyZWk3eaP/MARMCJEInsaPcxEoz1VLs\nrEfcjVvi/LjPizaaJxKhU/bSn7TAOFelnVq2eZ/Y1amXk127tNCvJQPimuL7SjvR\nCSge047UjdOFbsc8A6x5FB2vp871NMV9jgWymm/BirK8mR0ped5u9SlgGtMO6z8U\nKSVuaAhSL0cBdF1pZviRRDIhe+mWgKmIUHgs5iD9P4E1tzggr5upOoejfQ5dJGe9\nNBPzjQul/ojeHqXcWG99KFvvbTy1E6JDCncmR+fx/m36ONeCQCyoHvSFDezApYLq\nYsH5Zz0aGRyUcyvDhenwF+cQIxE/+yINvgB5BA61oQKBgQDbQAxcAwJY+vfP0qUn\nwpe+gw/Sctq55RhfRsOwPmbj39K6W1iB6Qcbk9WwDJfQu8b6jA9kK/JIgHNWnVvr\nlBafPE+npwGgUl4OHCUEl3vFPu4a1vTH0UeRm67S1yfTOPc8WeKeRWjs5vc/fLx4\nfyzAQ1B9aq98E3K1L21xCPbIYwKBgQDMpd861foGaYf3E8Cj2QaNrdeRfPq2UAUO\nlJXh7RKv3Iah3PfzTNblJx7bLMdZVwYpUjxXUs+HVJj/9TkejBcjOt3HnH4eVzbb\nQBcYJye+oSDP9REPOdXfTI5z2Q/MtSODPniSt4Lim/rCmYIfreDiO6BTWs7LDTeE\nHkuNZlbcIQKBgA3foKiV3CkrQFEbQC4i5x08B91GPUb0EzW8MZfOaw5SVHBMZW5b\nA4MgOK5aLaUcrLuf7z1kdoFV93ZsoKtohIHw/A1cyQKPE7qK12DSARf7Im/6WCTo\nvkGde1OGH9QCz8o22dswAzKybsTKrNZnHbrQx6AYByCvzltes+sqKQuHAoGAAoUc\nXZYa8Q9FnFZC7gGTIhV87Q6z66DKnyZXPiP0MfQuODoHV5ifoMy9hYdkoQYATmvz\n0EN1yL3S8HvtiyHAey+TYYzcxLTgOQzt+98njyJezBDBeAWHS6ueqXCH0EZ+vHP9\nehkGZJH1IYZQYuF6Pm7rh3s7xqZQA7F3zrLu6OECgYEAyrwdMERxD2mXjebIjagu\nPgsRKcIYNEHaLEJNbyD3odQqgBMOilGU63AUXZ+xtrS7WnBRQ3Hkk6D2AzVoco54\nlSo0YNVW7OtDJTpEVJMBEEzrmIAA5jPgmZ4Vl0DRWj/+Dkahe7x09tvWIP3lwrip\nBT9kTaYeRFCD1+5+D2JCVvc=\n-----END PRIVATE KEY-----\n",
        "client_email": "bigquery-service-account@org-service-accounts-401323.iam.gserviceaccount.com",
        "client_id": "104246874771845170438",
        "auth_uri": "https://accounts.google.com/o/oauth2/auth",
        "token_uri": "https://oauth2.googleapis.com/token",
        "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
        "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/bigquery-service-account%40org-service-accounts-401323.iam.gserviceaccount.com",
        "universe_domain": "googleapis.com"
      },
    projectId: "ecommerce-20231128",
        // credentials: env.GOOGLE_CREDENTIALS,
        // projectId: env.GOOGLE_PROJECT_ID,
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