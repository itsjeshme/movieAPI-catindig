const mongoose = require('mongoose');


const commentSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },

    text: {
      type: String,
      required: true,
      trim: true,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

const movieSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, 'Movie title is required']
    },

    director: {
        type: String,
        required: [true, 'Director is required']
    },

    year: {
        type: Number,
        required: [true, 'Year is required'],
        min: 1800
    },

    description: {
      type: String,
      required: [true, 'Movie description is required'],
      trim: true,
    },

    genre: {
          type: String,
          required: true,
          trim: true,
    },

    comments: [commentSchema],
    },

    {
    timestamps: true,

});

module.exports = mongoose.model('Movie', movieSchema);