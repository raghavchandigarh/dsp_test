/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 */

const implementation =
  require('../../controllers/ApiFilms');

const createFilm = async (request, response, next) => {
  return implementation.createFilm(request, response, next);
};


module.exports = {
  createFilm,
};