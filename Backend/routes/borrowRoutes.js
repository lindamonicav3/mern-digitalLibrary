const express = require('express');
const Book = require('../db/models/bookSchema');
const checkToken = require('../middlewares/checkToken');

const router = express.Router();

router.post('/book/:id/request', checkToken, async (req, res) => {
  const bookId = req.params.id;
  const userId = req.user.id;

  console.log('bookId', bookId);
  console.log('userId', userId);

  const book = await Book.findById(bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  book.status = 'Requested';
  book.requestedBy = userId;

  await book.save();

  return res.status(200).json({
    message: 'Book requested successfully',
  });
});

router.patch('/book/:id/accept', checkToken, async (req, res) => {
  try {
    const bookId = req.params.id;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    book.status = 'Borrowed';
    book.borrowedBy = book.requestedBy;
    book.requestedBy = null;

    await book.save();

    return res.status(200).json({
      message: 'Request accepted',
      book,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
});

router.patch('/book/:id/reject', checkToken, async (req, res) => {
  try {
    const bookId = req.params.id;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    book.status = 'Available';
    book.requestedBy = null;

    await book.save();

    return res.status(200).json({
      message: 'Request rejected',
      book,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
});

//i am the owner of the book, requests I recieved for it(Books I own that others requested)
router.get('/book/requests/incoming', checkToken, async (req, res) => {
  try {
    const userId = req.user.id;
    console.log('Logged in user:', userId);

    const books = await Book.find({
      owner: userId,
      status: 'Requested',
    })
      .populate('requestedBy', 'name email')
      .sort({ updatedAt: -1 });
    console.log('Incoming books found:', books.length);
    console.log(books);
    return res.status(200).json(books);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
});

//Books I requested from others
router.get('/book/requests/outgoing', checkToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const books = await Book.find({
      requestedBy: userId,
      status: { $in: ['Requested', 'Borrowed'] },
    })
      .populate('owner', 'name email')
      .sort({ updatedAt: -1 });

    return res.status(200).json(books);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
});

router.post('/book/:id/return', checkToken, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    book.status = 'Available';
    book.borrowedBy = null;
    book.requestedBy = null;

    await book.save();

    return res.status(200).json({ message: 'Book returned successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
