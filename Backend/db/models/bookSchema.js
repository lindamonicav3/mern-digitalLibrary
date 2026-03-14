const mongoose = require('mongoose');

const bookSchema = mongoose.Schema({
  title: String,
  author: String,
  genre: String,
  description: String,
  image: String,
  status: {
    type: String,
    enum: ['Available', 'Requested', 'Borrowed'],
    default: 'Available',
  },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  borrowedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dueDate: Date,
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
