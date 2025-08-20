import React from "react";
import { useEffect,useState } from "react";

const UseEffect = () => {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    document.title = counter;
    console.log("useEffect running ...");
  }, [counter]);

  return (
    <>
      <h1>{counter}</h1>
      <button
        onClick={() => setCounter(counter + 1)}
        className="btn btn-primary mx-3"
      >
        Increase
      </button>
      <button
        onClick={() => setCounter(counter - 1)}
        className="btn btn-danger mx-3"
      >
        Decrease
      </button>
    </>
  );
};

export default UseEffect;
