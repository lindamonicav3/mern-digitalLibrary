import { Link, Navigate } from 'react-router-dom';

import './Home.css';

const Home = () => {
  const token = localStorage.getItem('token');

  if (token) return <Navigate to="/books" />;

  return (
    <div className="home">
      <div className="home-card">
        <div className="logo">📚</div>

        <h1>Digital Library</h1>
        <p className="subtitle">Manage • Share • Borrow books effortlessly</p>

        <div className="btn-group">
          <Link to="/login" className="btn primary">
            Login
          </Link>

          <Link to="/signup" className="btn secondary">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
