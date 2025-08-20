import React, { useEffect, useState } from "react";

const Register = () => {
  const [email, setemail] = useState();
  const [password, setPassword] = useState();
  const [age, setAge] = useState(13);

  const handleRegister = (event) => {
    event.preventDefault();
  };

  const increaseAge = (event) => {
    event.preventDefault()
    setAge(age + 1);
  };

  useEffect(() => {
    console.log("age ", age);
  }, [age]);

  return (
    <form onSubmit={handleRegister}>
      {age > 18 ? (
        <div>
          <h1>{age}</h1>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            placeholder="Enter email"
            required
          />
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Enter Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Submit</button>
        </div>
      ) : (
        <h1>You Are not Allowed</h1>
      )}
      <button onClick={increaseAge}>Increase</button>
    </form>
  );
};

export default Register;
