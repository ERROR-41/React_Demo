import React, { useEffect, useState } from "react";

const Fatch_Data_Api = () => {
  const [apiData, setApiData] = useState([]);
  useEffect(() => {
    const fatchDataFromApi = async () => {
      const api = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await api.json();
      setApiData(data);
      console.log("my-data = ", data);
    };

    fatchDataFromApi();
  }, []);

  return (
    <div>
      {apiData.map((data) => (
        <div
          key={data.id}
          className=" bg-success text-white-500  mb-2 p-2 border-2 rounded-1"
        >   
          <h3>{data.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default Fatch_Data_Api;
