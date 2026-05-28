const express = require('express');
const movieController = require('../controllers/movie');
const { verify , verifyAdmin } = require("../auth");

const router = express.Router();

// All users
router.get('/getMovies', movieController.getAllMovies);
router.get('/getMovie/:movieId', movieController.getMovieById);
router.get('/getComments/:movieId', movieController.getMovieComments);


// Admins
router.post('/addMovie', verify, verifyAdmin, movieController.addMovie);
router.patch('/updateMovie/:movieId', verify, verifyAdmin, movieController.updateMovie);
router.delete('/deleteMovie/:movieId', verify, verifyAdmin, movieController.deleteMovie);


// Users only
router.post('/addComment/:movieId', verify, movieController.addMovieComment);

module.exports = router;