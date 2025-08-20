import React from 'react'

const Navbar = ({ cartItemCount }) => {
  return (
    <div>
      <h1>cartItem: {cartItemCount}</h1>
    </div>
  );
};

export default Navbar