const { camelCase } = require('../../../../../evershop/util/camelCase');

module.exports = {
  Query: {
    currentCustomer: async (root, args, { customer }) =>
      customer ? camelCase(customer) : null
  }
};
