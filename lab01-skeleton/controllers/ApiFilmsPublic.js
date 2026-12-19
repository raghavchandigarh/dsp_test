'use strict';
const FilmsService = require('../service/FilmsService');
const links = require('../controllers/link');

module.exports.getPublicFilms = function getPublicFilms(req, res, next) {
  // Extract the query parameter
  const pageNo = req.query.pageNo;

  FilmsService.getPublicFilms(pageNo)
    .then((films) => {
      const filmsWithLinks = films.map((film) => links.addToFilm(film));
      res.status(200).json(filmsWithLinks);
    })
    .catch((error) => {
      res.status(500).json({ message: "Internal server error" });
    });
};

module.exports.getSinglePublicFilm = function getSinglePublicFilm(req, res, next) {
  const filmId = req.params.filmId;
  
  FilmsService.getSinglePublicFilm(filmId)
    .then((film) => {
        const filmWithLink = links.addToFilm(film);
        res.status(200).json(filmWithLink);
    })
    .catch((error) => {
        if(error == "Film not found" || error == "Film is not public") {
            res.status(404).json({ message: "Film not found or not public" });
        } else {
            res.status(500).json({ message: "Internal server error" });
        }
    });
};