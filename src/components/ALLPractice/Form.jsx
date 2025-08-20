import React from "react";
import { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSumit = (e) => {
    e.preventDefault();
    alert("Your form has been submitted" + `${name}, ${email}, ${password}`);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <>
      <form onSubmit={handleSumit} className=" d-flex  flex-column gap-2 col-6">
        <div>
          Name:-
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            name="name"
            value={name}
            required
          />
        </div>
        <h4>{name}</h4>

        <div>
          Email:-
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            name="email"
            value={email}
            required
          />
        </div>
        <p>{email}</p>
        <div>
          Password:-
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            name="password"
            value={password}
            required
          />
        </div>
        <p>{password}</p>
        <button type="submit" className="btn  btn-sm bg-primary">
          Submit
        </button>
      </form>
    </>
  );
};

export default Form;
