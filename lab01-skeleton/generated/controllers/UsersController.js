/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 */

const implementation =
  require('../../controllers/Users');

const authenticateUser = async (request, response, next) => {
  return implementation.authenticateUser(request, response, next);
};


module.exports = {
  authenticateUser,
};