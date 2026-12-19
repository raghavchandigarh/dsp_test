'use strict';

/**
 * Replace every /change/me placeholder with the URI of the corresponding
 * operation defined in the OpenAPI document.
 */
module.exports.getFilmManager = function getFilmManager() {
  return {
    films: '/api/films',
    privateFilms: '/api/films/private',
    publicFilms: '/api/films/public',
    invitedPublicFilms: '/api/films/public', // The lab uses the public films list to find invitations
    reviewAssignments: '/api/films/public',  // Base path for reviews is tied to public films
    users: '/api/users',
    usersAuthenticator: '/api/users/authenticator'
  };
};

/**
 * These functions can be used on the response of a controller to add the self link or the link to other resources according to the HATEOAS principles.
 */
module.exports.addToFilm = function addToFilm(response) {
  const basePath = response.private ? '/api/films/private' : '/api/films/public';
  response.self = `${basePath}/${response.id}`;

  return response;
};

module.exports.addToUser = function addToUser(response) {
  return response;
};


module.exports.addToReview = function addToReview(response) {
  response.self = `/api/films/public/${response.filmId}/reviews/${response.reviewerId}`;
  return response;
};
