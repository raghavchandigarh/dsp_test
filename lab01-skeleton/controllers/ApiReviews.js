'use strict';
const ReviewsService = require('../service/ReviewsService');
const links = require('../controllers/link');
const validator = require('../controllers/validators');

module.exports.getFilmReviews = function getFilmReviews(req, res, next) {
  const filmId = req.params.filmId;
  const pageNo = req.query.pageNo;

  ReviewsService.getFilmReviews(filmId, pageNo)
    .then((reviews) => {
      const reviewsWithLinks = reviews.map(review => links.addToReview(review));
      res.status(200).json(reviewsWithLinks);
    })
    .catch(() => res.status(500).json({ message: "Internal server error" }));
};

module.exports.issueFilmReview = function issueFilmReview(req, res, next) {
  const filmId = req.params.filmId;
  const owner = req.user.id;
  const reviews = req.body;

  // The request body is an array of review invitations, so we validate each one
  for (const review of reviews) {
    if (!validator.validateReview(review)) {
      return res.status(400).json({ errors: validator.validateReview.errors });
    }
  }

  ReviewsService.issueFilmReview(reviews, filmId, owner)
    .then((createdReviews) => {
      const reviewsWithLinks = createdReviews.map(review => links.addToReview(review));
      res.status(201).json(reviewsWithLinks);
    })
    .catch((error) => {
      if (error === "NO_FILMS" || error === "NO_PUBLIC_FILM") res.status(404).json({ message: "Film not found" });
      else if (error === "USER_NOT_OWNER") res.status(403).json({ message: "Forbidden" });
      else if (error === "REVIEW_ALREADY_EXISTS") res.status(409).json({ message: "Review already exists" });
      else res.status(500).json({ message: "Internal server error" });
    });
};

module.exports.getSingleReview = function getSingleReview(req, res, next) {
  const filmId = req.params.filmId;
  const reviewerId = req.params.reviewerId;

  ReviewsService.getSingleReview(filmId, reviewerId)
    .then((review) => res.status(200).json(links.addToReview(review)))
    .catch((error) => {
      if (error === "NO_FILMS" || error === "NO_REVIEW") res.status(404).json({ message: "Review not found" });
      else res.status(500).json({ message: "Internal server error" });
    });
};

module.exports.updateSingleReview = function updateSingleReview(req, res, next) {
  const filmId = req.params.filmId;
  const reviewerId = req.params.reviewerId;
  const reviewer = req.user.id; // The logged-in user making the PUT request
  const review = req.body;

  if (!validator.validateReview(review)) {
    return res.status(400).json({ errors: validator.validateReview.errors });
  }

  ReviewsService.updateSingleReview(review, filmId, reviewerId, reviewer)
    .then(() => res.status(204).end())
    .catch((error) => {
      if (error === "NO_FILMS" || error === "NO_REVIEW") res.status(404).json({ message: "Review not found" });
      else if (error === "USER_NOT_REVIEWER") res.status(403).json({ message: "Forbidden" });
      else res.status(500).json({ message: "Internal server error" });
    });
};

module.exports.deleteSingleReview = function deleteSingleReview(req, res, next) {
  const filmId = req.params.filmId;
  const reviewerId = req.params.reviewerId;
  const owner = req.user.id; // Only the film owner can delete an invitation

  ReviewsService.deleteSingleReview(filmId, reviewerId, owner)
    .then(() => res.status(204).end())
    .catch((error) => {
      if (error === "NO_FILMS" || error === "NO_REVIEW") res.status(404).json({ message: "Review not found" });
      else if (error === "USER_NOT_OWNER") res.status(403).json({ message: "Forbidden" });
      else if (error === "REVIEW_COMPLETED") res.status(409).json({ message: "Review already completed" });
      else res.status(500).json({ message: "Internal server error" });
    });
};