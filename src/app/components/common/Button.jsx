'use client';
import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

const Button = ({ children, onClick, className = '', type = 'button' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={clsx(
        "mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-300 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow text-lg font-semibold",
        className
      )}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
};

export default Button;
