'use strict';

const UsersService = require('../service/UsersService.js');

module.exports.authenticateUser = function authenticateUser(req, res, next) {
    UsersService.authenticateUser(req, res, next)
        .then((user) => {
            res.status(200).json(user);
        })
        .catch((error) => {
            res.status(401).json({ message: error });
        }); 
};
