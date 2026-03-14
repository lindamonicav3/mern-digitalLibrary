import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/privateRoute/privateRoute';
import Home from './pages/Home/home';
import Book from './pages/Book/book';
import AddBook from './pages/Book/add-book';
import Login from './pages/Auth/login';
import Signup from './pages/Auth/signup';
import Requests from './pages/Book/requests';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/books" element={<Book />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/edit-book/:id" element={<AddBook />} />
          <Route path="/requests" element={<Requests />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
