import React, { useState } from "react";

const Form2 = () => {
  const personObj = { email: "", password: "" };

  const [person, setPerson] = useState(personObj);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(person)
    setPerson(personObj) // Reset form by setting state back to initial values
  }

  return (
    <div className="rounded-2xl bg-gradient-to-tr from-red-200 to-blue-100">
      <div className="mx-auto w-md h-[88vh] d-flex flex-col justify-content-center align-items-center">
        <p className="text-4xl pb-6 font-monospace text-gray-600 font-bold">
          Login Form
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label
              className="d-block text-lg font-semibold text-gray-600 font-monospace"
              htmlFor="email"
            >
              Email:
            </label>
            <input
              className="mt-2 outline-1 text-gray-600 font-lg font-semibold font-monospace w-md border px-3 py-2 rounded-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="email"
              name="email"
              
              value={person.email}
              onChange={(event) => setPerson({ ...person, email: event.target.value })}
              id="email"
            />
          </div>
          <div className="mb-2">
            <label
              className="text-lg text-gray-600 d-block font-monospace font-semibold"
              htmlFor="age"
            >
              Password:
            </label>
            <input
              className="mt-2 w-md outline-1 text-gray-600 font-lg font-semibold font-monospace border px-3 py-2 rounded-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="password"
              name="age"
              onChange={(e) => setPerson({ ...person, password: e.target.value })}
              value={person.password}
              id="age"
            />
          </div>
          <button
            className="btn outline-none font-monospace btn-outline-primary mt-4 px-3 py-2 w-md"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form2;
