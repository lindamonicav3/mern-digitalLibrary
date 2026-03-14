import { useState } from 'react';

import { useNavigate } from 'react-router-dom';
import axios from '../../utils/axiosInstance';
import { toast } from 'react-toastify';

import './Signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const onfieldChange = (e, field) => {
    setUser({ ...user, [field]: e.target.value });
  };

  const onSignup = async () => {
    // console.log(user);
    try {
      const response = await axios.post('/user/signup', user);
      toast.success('User created successfully');
      navigate('/login');
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <>
      <div className="auth">
        <div className="auth-card">
          <h2>Sign Up</h2>

          <input
            placeholder="Name"
            name="name"
            onChange={e => onfieldChange(e, 'name')}
          />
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
          <input
            type="password"
            placeholder="Confirm Password"
            name="confirmPassword"
            onChange={e => onfieldChange(e, 'confirmPassword')}
          />

          <button onClick={onSignup}>Create Account</button>

          <p className="auth-footer">
            Already have an account?{' '}
            <span onClick={() => navigate('/login')}>Login</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Signup;
