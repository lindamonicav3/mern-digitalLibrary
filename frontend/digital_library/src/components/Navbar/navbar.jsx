import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));

  const OnLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="logo">📚 Digital Library</div>

      <div className="nav-links">
        <span className="username">Hi, {user?.name}</span>

        <Link to="/books">Books</Link>
        <Link to="/add-book">Add Book</Link>
        <Link to="/requests">Requests</Link>

        <button onClick={OnLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
