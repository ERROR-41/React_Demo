import React, { useState } from "react";

const Person = () => {
  const [count, setCount] = useState(0);
  const [person, setPerson] = useState({
    name: "Md.omar",
    age: 25,
    gmail: "mdomarsadek41@gmail.com",
    pincode: 2323,
    address: {
      city: "mirpur",
      state: "dhaka"
    }
  });

  const onHandleClick = () => {
    setCount(count + 1);

    setPerson((prevPerson) => ({
      ...prevPerson,
      age: prevPerson.age + 1,
      pincode: Math.floor(Math.random() * 9000) + 1000, 
      address: {
        ...prevPerson.address,city:"mirpur 15"
      }
    }));
    
  }

  const clearAll = () => {
    setCount(0)
    setPerson(set => ({
      ...set, age: 25
    }))
  }

  return (
 
      <div>
        <h1>Details About me</h1>
        <ul>
          <li>
            <p>Name: {person.name}</p>
            <p>Age: {person.age}</p>
            <p>Gmail: {person.gmail}</p>
            <p>Pincode: {person.pincode}</p>
            <p>City: {person.address.city}</p>
            <p>State: {person.address.state}</p>
          </li>
        </ul>
        <p>Count : {count}</p>
        <button className="btn btn-light" onClick={onHandleClick}>
          Click to change the age
        </button>
        <button className="ms-3 btn btn-danger" onClick={clearAll}>
          Clear
        </button>
      </div>

  );
};

export default Person;
