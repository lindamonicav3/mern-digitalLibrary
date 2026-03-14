import { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import axios from '../../utils/axiosInstance';
import { toast } from 'react-toastify';

import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    email: '',
    password: '',
  });

  const onfieldChange = (e, field) => {
    setUser({ ...user, [field]: e.target.value });
  };

  const OnLogin = async () => {
    try {
      const response = await axios.post('/user/login', user);
      // console.log(response);
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('User logged in successfully');
        navigate('/books');
      }
    } catch (e) {
      if (e.response?.data?.message) {
        toast.error(e.response.data.message);
      } else toast.error(e.message);
    }
  };

  return (
    <>
      <div className="auth">
        <div className="auth-card">
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Login to your Digital Library</p>

          <input
            placeholder="Email"
            name="email"
            onChange={e => onfieldChange(e, 'email')}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={e => onfieldChange(e, 'password')}
          />

          <button onClick={OnLogin}>Login</button>

          <p className="auth-footer">
            Don’t have an account?{' '}
            <span onClick={() => navigate('/signup')}>Sign up</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
