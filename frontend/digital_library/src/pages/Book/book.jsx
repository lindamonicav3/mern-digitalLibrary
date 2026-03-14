import { useEffect, useState } from 'react';
import axios from '../../utils/axiosInstance';

import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { X, SquarePen } from 'lucide-react';

import './Book.css';

const Book = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  // console.log('Logged user:', user?.id);

  const [books, setBooks] = useState([]);

  //Search & Filters
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [status, setStatus] = useState('All');

  //Fetch all books
  const getAllBooks = async () => {
    try {
      const response = await axios.get('/book', {
        params: {
          search,
          genre,
          status,
        },
      });

      setBooks(response.data);
      // console.log(response.data);
    } catch (e) {
      toast.error(e.message);
    }
  };

  useEffect(() => {
    getAllBooks();
  }, [search, genre, status]);

  //Request book
  const confirmRequest = id => {
    confirmAlert({
      title: 'Confirm Request',
      message: 'Are you sure you want to request this book?',
      buttons: [
        {
          label: 'Yes',
          onClick: () => requestBook(id),
        },
        {
          label: 'No',
        },
      ],
    });
  };

  const requestBook = async id => {
    try {
      await axios.post(`/book/${id}/request`);
      toast.success('Book requested successfully');
      getAllBooks();
    } catch (e) {
      toast.error(e.message);
    }
  };

  //Delete
  const confirmDelete = id => {
    confirmAlert({
      title: 'Confirm Delete',
      message: 'Are you sure you want to delete this book?',
      buttons: [
        {
          label: 'Yes',
          onClick: () => deleteBook(id),
        },
        {
          label: 'No',
        },
      ],
    });
  };

  const deleteBook = async bookId => {
    try {
      await axios.delete('/book/' + bookId);
      toast.success('Book deleted successfully');
      getAllBooks();
    } catch (e) {
      toast.error(e.message);
    }
  };

  //Edit
  const onEditIconClick = id => {
    navigate(`/edit-book/${id}`);
  };

  //Return
  const confirmReturn = id => {
    confirmAlert({
      title: 'Return Book',
      message: 'Are you sure you want to return this book?',
      buttons: [
        {
          label: 'Yes',
          onClick: () => returnBook(id),
        },
        { label: 'No' },
      ],
    });
  };

  const returnBook = async id => {
    try {
      await axios.post(`/book/${id}/return`);
      toast.success('Book returned successfully');
      getAllBooks();
    } catch (e) {
      toast.error(e.response?.data?.message || e.message);
    }
  };

  return (
    <>
      <div className="book-page">
        <h2>Available Books</h2>

        {/*Filters */}
        <div className="filters">
          <input
            placeholder="Search by title or author"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select value={genre} onChange={e => setGenre(e.target.value)}>
            <option value="All">All Genres</option>
            <option value="Fiction">Fiction</option>
            <option value="Non-fiction">Non-fiction</option>
            <option value="Biography">Biography</option>
            <option value="Fantasy">Fantasy</option>
          </select>

          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Requested">Requested</option>
            <option value="Borrowed">Borrowed</option>
          </select>

          <button
            className="clear-btn"
            onClick={() => {
              setSearch('');
              setGenre('All');
              setStatus('All');
            }}
          >
            Clear
          </button>
        </div>

        <div className="book-grid">
          {books.length
            ? books.map(book => (
                <div className="book-card">
                  <div className="image-wrapper">
                    <img src={book.image || '/no-image.jpg'} alt={book.title} />

                    {/*ACTION ICONS */}
                    {book.owner?._id === user?.id && (
                      <div className="card-actions">
                        <SquarePen
                          size={14}
                          className="icon edit"
                          onClick={() => onEditIconClick(book._id)}
                        />

                        <X
                          size={14}
                          className="icon trash"
                          onClick={() => confirmDelete(book._id)}
                        />
                      </div>
                    )}
                  </div>
                  <div className="book-info">
                    <h3>{book.title}</h3>
                    <p className="description">{book.description}</p>
                    <p className="author">{book.author}</p>
                    <span className={`status ${book.status.toLowerCase()}`}>
                      {book.status}
                    </span>
                    {!(book.owner?._id === user?.id) &&
                      book.status === 'Available' && (
                        <button
                          className="request-btn"
                          onClick={() => confirmRequest(book._id)}
                        >
                          Request
                        </button>
                      )}
                    {book.borrowedBy?._id === user?.id &&
                      book.status === 'Borrowed' && (
                        <button
                          className="return-btn"
                          onClick={() => confirmReturn(book._id)}
                        >
                          Return
                        </button>
                      )}
                  </div>
                </div>
              ))
            : Array(5)
                .fill('')
                .map((_, index) => (
                  <div className="book-card skeleton-card">
                    <Skeleton height={160} />
                    <div className="book-info">
                      <Skeleton height={18} width="70%" />
                      <Skeleton height={12} count={3} />
                      <Skeleton height={14} width="40%" />
                    </div>
                  </div>
                ))}
        </div>
      </div>
    </>
  );
};

export default Book;
