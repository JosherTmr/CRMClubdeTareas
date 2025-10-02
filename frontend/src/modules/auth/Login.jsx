import React from 'react';
import useAuthStore from '../../store/authStore';
import Button from '../../components/Button';
import './Login.css';

const Login = () => {
  const login = useAuthStore((state) => state.login);

  const handleLogin = (role) => {
    login('Test User', role);
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login</h2>
        <p>Select a role to log in:</p>
        <div className="login-buttons">
          <Button primary onClick={() => handleLogin('Admin')}>Login as Admin</Button>
          <Button primary onClick={() => handleLogin('Colaborador')}>Login as Collaborator</Button>
          <Button primary onClick={() => handleLogin('Viewer')}>Login as Viewer</Button>
        </div>
      </div>
    </div>
  );
};

export default Login;