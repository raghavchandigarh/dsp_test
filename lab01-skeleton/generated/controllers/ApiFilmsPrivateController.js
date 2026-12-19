/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 */

const implementation =
  require('../../controllers/ApiFilmsPrivate');

const deleteSinglePrivateFilm = async (request, response, next) => {
  return implementation.deleteSinglePrivateFilm(request, response, next);
};

const getPrivateFilms = async (request, response, next) => {
  return implementation.getPrivateFilms(request, response, next);
};

const getSinglePrivateFilm = async (request, response, next) => {
  return implementation.getSinglePrivateFilm(request, response, next);
};

const updateSinglePrivateFilm = async (request, response, next) => {
  return implementation.updateSinglePrivateFilm(request, response, next);
};


module.exports = {
  deleteSinglePrivateFilm,
  getPrivateFilms,
  getSinglePrivateFilm,
  updateSinglePrivateFilm,
};