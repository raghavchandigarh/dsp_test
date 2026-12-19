/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 */

const implementation =
  require('../../controllers/ApiReviews');

const deleteSingleReview = async (request, response, next) => {
  return implementation.deleteSingleReview(request, response, next);
};

const getFilmReviews = async (request, response, next) => {
  return implementation.getFilmReviews(request, response, next);
};

const getSingleReview = async (request, response, next) => {
  return implementation.getSingleReview(request, response, next);
};

const issueFilmReview = async (request, response, next) => {
  return implementation.issueFilmReview(request, response, next);
};

const updateSingleReview = async (request, response, next) => {
  return implementation.updateSingleReview(request, response, next);
};


module.exports = {
  deleteSingleReview,
  getFilmReviews,
  getSingleReview,
  issueFilmReview,
  updateSingleReview,
};