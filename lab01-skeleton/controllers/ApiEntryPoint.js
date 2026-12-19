'use strict';
const links = require('../controllers/link');

module.exports.getFilmManager = function getFilmManager(req, res, next) {
  const rootLinks = links.getFilmManager();
  res.status(200).json(rootLinks);
};