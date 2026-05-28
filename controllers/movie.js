const Movie = require('../models/Movie');
const { errorHandler } = require('../auth');


// Add Movie for Admins Only
module.exports.addMovie = (req, res) => {

    const newMovie = new Movie({
        title: req.body.title,
        director: req.body.director,
        year: req.body.year,
        description: req.body.description,
        genre: req.body.genre
    });

    return newMovie.save()
        .then(movie => res.status(201).send({
            message: "Movie added successfully",
            movie
        }))
        .catch(error => errorHandler(error, req, res));
};


// Get All Movies
module.exports.getAllMovies = (req, res) => {

    return Movie.find({})
        .then(movies => res.status(200).send(movies))
        .catch(error => errorHandler(error, req, res));
};


// Get Movie By ID
module.exports.getMovieById = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {

            if (!movie) {
                return res.status(404).send({
                    error: "Movie not found"
                });
            }

            return res.status(200).send(movie);
        })
        .catch(error => errorHandler(error, req, res));
};


// Update Movie for Admins Onlyy
module.exports.updateMovie = (req, res) => {

    return Movie.findByIdAndUpdate(
        req.params.movieId,
        req.body,
        { new: true }
    )
    .then(updatedMovie => {

        if (!updatedMovie) {
            return res.status(404).send({
                error: "Movie not found"
            });
        }

        return res.status(200).send({
            message: "Movie updated successfully",
            updatedMovie
        });
    })
    .catch(error => errorHandler(error, req, res));
};


// Delete Movie for Admins Only
module.exports.deleteMovie = (req, res) => {

    return Movie.findByIdAndDelete(req.params.movieId)
        .then(result => {

            if (!result) {
                return res.status(404).send({
                    error: "Movie not found"
                });
            }

            return res.status(200).send({
                message: "Movie deleted successfully"
            });
        })
        .catch(error => errorHandler(error, req, res));
};


// Add Comment
module.exports.addMovieComment = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {

            if (!movie) {
                return res.status(404).send({
                    error: "Movie not found"
                });
            }

            movie.comments.push({
                username: req.user.email,
                text: req.body.text
            });

            return movie.save();
        })
        .then(updatedMovie => res.status(201).send({
            message: "Comment added successfully",
            updatedMovie
        }))
        .catch(error => errorHandler(error, req, res));
};


// GGet Comments
module.exports.getMovieComments = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {

            if (!movie) {
                return res.status(404).send({
                    error: "Movie not found"
                });
            }

            return res.status(200).send(movie.comments);
        })
        .catch(error => errorHandler(error, req, res));
};