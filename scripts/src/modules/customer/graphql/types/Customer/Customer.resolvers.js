import camelCase from '../../../../../evershop/util/camelCase.js';

export default {
  Query: {
    currentCustomer: async (root, args, { customer }) =>
      customer ? camelCase(customer) : null
  }
};
