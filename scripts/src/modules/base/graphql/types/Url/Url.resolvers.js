import { buildUrl } from '../../../../../evershop/router/buildUrl.js';

export default {
  Query: {
    url: (root, { routeId, params = [] }) => {
      const queries = [];
      params.forEach((param) => {
        // Check if the key is a string number
        if (param.key.match(/^[0-9]+$/)) {
          queries.push(param.value);
        } else {
          queries[param.key] = param.value;
        }
      });
      return buildUrl(routeId, queries);
    }
  }
};
