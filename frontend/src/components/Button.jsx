import React from 'react';
import './Button.css';

const Button = ({ children, onClick, primary, secondary }) => {
  const buttonClass = primary ? 'button-primary' : secondary ? 'button-secondary' : 'button';
  return (
    <button className={buttonClass} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;