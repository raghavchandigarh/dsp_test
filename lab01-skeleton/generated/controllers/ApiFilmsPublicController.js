/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 */

const implementation =
  require('../../controllers/ApiFilmsPublic');

const getPublicFilms = async (request, response, next) => {
  return implementation.getPublicFilms(request, response, next);
};

const getSinglePublicFilm = async (request, response, next) => {
  return implementation.getSinglePublicFilm(request, response, next);
};


module.exports = {
  getPublicFilms,
  getSinglePublicFilm,
};