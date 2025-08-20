import React from "react";

const Cart = ({ cartItems, onRemove, onOneRemove }) => {
  return (
    <div>
      <ul className="list-disc">
        {cartItems.map((item, index) => (
          <li onClick={() => onOneRemove(item)} key={index}>
            {item}
          </li>
        ))}
      </ul>
      <button onClick={onRemove} className="btn btn-success">
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
