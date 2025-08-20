import React from 'react'

function Laptop({ brandName, model, price })
{
    const obj = {
        border:"2px solid red"
    };

  return (
    <div style={ obj} className='div'>
      <h3>BrandName = {brandName}</h3>
      <h3>Model ={model}</h3>
          <h3>Price ={price}</h3>
          <br />
    </div>
  );
}

export default Laptop