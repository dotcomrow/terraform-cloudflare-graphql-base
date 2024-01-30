import Ajv from 'ajv';
import ajvErrors from 'ajv-errors';
import addFormats from 'ajv-formats';
import getConfig from '../../../evershop/util/getConfig.js';

// Initialize the ajv instance
const ajv = new Ajv({
  strict: false,
  useDefaults: 'empty',
  allErrors: true
});

// Add the formats
addFormats(ajv);
ajvErrors(ajv);

/**
 * This function validates the address using the schema defined in the configuration {customer: {addressSchema: { ... }}}
 */
export const validateAddress = function validateAddress(address) {
  const addressSchema = getConfig(env,'customer.addressSchema', undefined);
  if (!addressSchema) {
    return true;
  }

  // Compile the schema
  const validate = ajv.compile(addressSchema);
  const valid = validate(address);
  if (!valid) {
    throw new Error(validate.errors[0].message);
  } else {
    return true;
  }
};
