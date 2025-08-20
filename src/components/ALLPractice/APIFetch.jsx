import axios from "axios";
import { useEffect, useState } from "react";

const APIFetch = () => {
  const [users, setUser] = useState([]);
  const [error, setError] = useState("");

  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => res.json())
  //     .then((data)=>setUser(data))
  // }, [])

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/user")
      .then((data) => setUser(data.data))
      .catch((err) => setError(err));
  }, []);

  return (
    <div>
      <h1>Fatch API Data</h1>
      {error && <p className="text-danger p-2 rounded bg-red-100">{error.message}</p>}
      <ul className="list-decimal">
        {users.map((user,id) => (
          <li key={id}>
            {user.name}
            <p>{user.email}</p>
            <p>Address: {user.address.city}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default APIFetch;
