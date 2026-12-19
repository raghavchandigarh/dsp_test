'use strict';

const FilmsService = require('../service/FilmsService.js');
const links = require('../controllers/link');
const validator = require('../controllers/validators');

module.exports.createFilm = function createFilm(req, res, next) {
    const film = req.body;
    const isValid = validator.validateFilm(film);
    if (!isValid) {
        res.status(400).json({ message: "Invalid film data" });
        return;
    }

    const ownerId = req.user.id; // Assuming the user ID is available in req.user
    FilmsService.createFilm(film, ownerId)
        .then((createdFilm) => {
            const filmWithLink = links.addToFilm(createdFilm);
            res.status(201).json(filmWithLink);
        })
        .catch((error) => {
            res.status(500).json({ message: "Internal server error" });
        });
};
