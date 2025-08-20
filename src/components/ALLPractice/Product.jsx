import React from "react";

const Product = ({title,brand,price,amount}) => {
  return (
    <>
      <h2>{title}</h2>
      <h2>{brand}</h2>
      <h2>{price} $</h2>
        <h3>{(amount<300) && <p>Your don't have enough money</p> }</h3>
      <br />
    </>
  );
};

export default Product;
