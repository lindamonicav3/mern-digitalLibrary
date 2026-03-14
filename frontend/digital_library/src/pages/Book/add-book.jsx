import { useEffect, useState } from 'react';
import axios from '../../utils/axiosInstance';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import './add-book.css';

const AddBook = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const [book, setBook] = useState({
    title: '',
    author: '',
    genre: '',
    description: '',
    image: '',
  });

  const onfieldChange = (e, field) => {
    setBook({ ...book, [field]: e.target.value });
  };

  const onSubmitBook = async () => {
    try {
      if (isEdit) {
        await axios.patch(`/book/${id}`, book);
        toast.success('Book updated successfully');
      } else {
        await axios.post('/book', book);
        toast.success('Book added successfully');
      }
      navigate('/books');
    } catch (e) {
      toast.error(e.message);
    }
  };

  useEffect(() => {
    if (isEdit) {
      getBookDetails();
    }
  }, [id]);

  const getBookDetails = async () => {
    try {
      const res = await axios.get(`/book/${id}`);
      console.log(res);
      setBook({
        title: res.data.title,
        author: res.data.author,
        genre: res.data.genre,
        description: res.data.description,
        image: res.data.image || '',
      });
    } catch (e) {
      toast.error('Failed to load book');
    }
  };

  const onImageUpload = async e => {
    // console.log('book-upload');
    try {
      const formdata = new FormData();
      formdata.append('image', e.target.files[0]);
      const response = await axios.post('/image-upload', formdata);
      // console.log('image-url', response);
      setBook({ ...book, image: response.data.url });
    } catch (e) {
      toast.error(e.message);
    }
  };

  const onCancel = () => {
    navigate('/books');
  };

  return (
    <>
      <div className="add-book">
        <h2>{isEdit ? 'Edit Book' : 'Add a New Book'}</h2>

        <input
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={e => onfieldChange(e, 'title')}
        />
        <input
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={e => onfieldChange(e, 'author')}
        />
        <input
          name="genre"
          placeholder="Genre"
          value={book.genre}
          onChange={e => onfieldChange(e, 'genre')}
        />
        <textarea
          name="description"
          placeholder="Description"
          value={book.description}
          onChange={e => onfieldChange(e, 'description')}
        />

        <input
          type="file"
          name="image"
          placeholder="Image URL"
          onChange={onImageUpload}
        />
        {book.image && (
          <div className="image-preview">
            <img src={book.image} alt="Book preview" />
          </div>
        )}

        <div className="action-buttons">
          <button onClick={onSubmitBook}>
            {isEdit ? 'Update Book' : 'Add Book'}
          </button>

          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </>
  );
};

export default AddBook;
