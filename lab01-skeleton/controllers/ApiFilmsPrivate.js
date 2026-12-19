'use strict';

const FilmsService = require('../service/FilmsService');
const links = require('../controllers/link');
const validator = require('../controllers/validators');

module.exports.getPrivateFilms = function getPrivateFilms(req,res,next) {
    const pageNo = req.query.pageNo;
    const ownerId = req.user.id;

    FilmsService.getPrivateFilms(ownerId, pageNo)
    .then((films) => {
        const filmsWithLinks = films.map((film) => links.addToFilm(film));
        res.status(200).json(filmsWithLinks);
    })
    .catch((error) => {
        next(error);
    });
};

module.exports.getSinglePrivateFilm = function getSinglePrivateFilm(req,res,next) {
    const filmId = req.params.filmId;
    const ownerId = req.user.id;

    FilmsService.getSinglePrivateFilm(ownerId, filmId)
    .then((film) => {
        const filmWithLink = links.addToFilm(film);
        res.status(200).json(filmWithLink);
    })
    .catch((error) => {
        if(error == "Film not found" || error == "Film is not private") {
            res.status(404).json({ message: "Film not found or not private" });
        } else {
            next(error);
        }
    });
};

module.exports.updateSinglePrivateFilm = function updateSinglePrivateFilm(req,res,next) {
    const filmId = req.params.filmId;
    const ownerId = req.user.id;
    const updatedFilmData = req.body;

    if(!validator.validateFilm(updatedFilmData)) {
        res.status(400).json({ message: "Invalid film data" });
        return;
    }

    FilmsService.updateSinglePrivateFilm(ownerId, filmId, updatedFilmData)
    .then(() => {
        res.status(200).json({ message: "Film updated successfully" });
    })
    .catch((error) => {
        if(error == "Film not found" || error == "Film is not private") {
            res.status(404).json({ message: "Film not found or not private" });
        } else {
            next(error);
        }
    });
};

module.exports.deleteSinglePrivateFilm = function deleteSinglePrivateFilm(req,res,next) {
    const filmId = req.params.filmId;
    const ownerId = req.user.id;

    FilmsService.deleteSinglePrivateFilm(ownerId, filmId)
    .then(() => {
        res.status(200).json({ message: "Film deleted successfully" });
    })
    .catch((error) => {
        if(error == "Film not found" || error == "Film is not private") {
            res.status(404).json({ message: "Film not found or not private" });
        } else if(error == "Unauthorized") {
            res.status(403).json({ message: "Unauthorized" });
        } else {
            next(error);
        }
    });
};