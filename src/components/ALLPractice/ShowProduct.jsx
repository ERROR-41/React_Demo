import React from 'react'

const ShowProduct = () =>
{
    let products = [
      { id: 1, title: "iphone-14", price: 15000 },
      { id: 2, title: "iphone -15", price: 16000 },
      { id: 3, title: "iphone- 16", price: 17000 },
      { id: 4, title: "iphone -17", price: 18000 }
    ];
  return (
    <div>
      {products.map((data) => (
        <div key={data.id}>
          <h1>Title ={data.title}</h1>
          <h2>Price ={data.price}</h2>
        </div>
      ))}
    </div>
  );
}

export default ShowProduct