import React from 'react'

const Events = () =>
{
    
    const addition = (a) =>
    {
        alert(a+20)
    }
  return (
    <div>
      <h1>We are learning Envents</h1>
      <button className='rounded-pill bg-green-500 px-4 py-2 text-base me-2'
        onClick={() => (alert('HI, BUTTON Clicked'))}>click Me</button>
      <button onClick={()=>addition(20)}>click Me2</button>
    </div>
  );
}

export default Events