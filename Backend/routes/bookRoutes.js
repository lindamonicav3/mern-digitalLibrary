const express = require('express');
const Book = require('../db/models/bookSchema');
const checkToken = require('../middlewares/checkToken');

const router = express.Router();

router.post('/book', checkToken, async (req, res) => {
  try {
    const { title, author, genre, description, image } = req.body;

    if (!title || !author) {
      return res.status(400).json({ message: 'Missing fields' });
    }
    const dbResponse = await Book.create({
      title,
      author,
      genre,
      description,
      image,
      owner: req.user.id,
      status: 'Available',
    });
    return res
      .status(201)
      .json({ message: 'Book added successfully', dbResponse });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
});

router.get('/book', checkToken, async (req, res) => {
  try {
    const { search, genre, status } = req.query;

    const query = {};

    // if (search) {
    //   query.title = search;
    // }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
      ];
    }

    if (genre && genre !== 'All') query.genre = genre;
    if (status && status !== 'All') query.status = status;

    const books = await Book.find(query)
      .populate('owner', 'name email')
      .populate('borrowedBy', 'name email')
      .populate('requestedBy', 'name email');

    return res.status(200).json(books);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
});

router.get('/book/:id', checkToken, async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Book.findById(id);
    return res.status(200).json(dbResponse);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
});

router.delete('/book/:id', checkToken, async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Book.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
});

router.patch('/book/:id', checkToken, async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Book.findByIdAndUpdate(id, req.body);
    return res.status(200).json({ message: 'Book updated successfully' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
