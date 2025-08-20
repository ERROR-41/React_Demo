import React, { useEffect,useState } from "react";

const Meal = () => {
  const [mealData, setMealData] = useState([]);
  const [area, setArea] = useState('indian');
  const [input, setInput] = useState('');

  useEffect(() => {
    const fatchDataFromAPI = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      const data = await api.json()
      console.log(data.meals)
      setMealData(data.meals)
    };
    fatchDataFromAPI()
  }, [area]);

  const handleSubmitForm = async(e) => {
    e.preventDefault();
    const api = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`
    );
    const data = await api.json();
    if (data && data.meals) {
      setMealData(data.meals);
    } 

    setInput("")

  }



  return (
    <div className="row mx-5">
      <div className="container mx-4 my-4 w-100 d-flex justify-content-center flex-wrap row-gap-4 ">
        <button
          onClick={() => setArea("indian")}
          type="button"
          className="btn btn-outline-primary mx-3"
        >
          Indian
        </button>
        <button
          onClick={() => setArea("Canadian")}
          type="button"
          className="btn btn-outline-danger mx-3"
        >
          Canadian
        </button>
        <button
          onClick={() => setArea("Thai")}
          type="button"
          className="btn btn-outline-light mx-3"
        >
          Thai
        </button>
        <button
          onClick={() => setArea("American")}
          type="button"
          className="btn btn-outline-info mx-3"
        >
          American
        </button>
        <button
          onClick={() => setArea("British")}
          type="button"
          className="btn btn-outline-warning mx-3"
        >
          British
        </button>

        <button
          onClick={() => setArea("Russian")}
          type="button"
          className="btn btn-outline-light mx-3"
        >
          Russian
        </button>
      </div>

      <div className="text-center my-4">
        <form onSubmit={handleSubmitForm} >
          <input type="text" name="search" onChange={(e)=>setInput(e.target.value)} className="rounded-1 p-2 m-2"/>
          <button type="submit" className="btn btn-success py-2 px-4">Search </button>
        </form>
      </div>

      {mealData.map((data) => (
        <div
          key={data.idMeal}
          className="col-6 col-md-4 col-lg-3 d-flex justify-content-between "
        >
          <img
            src={data.strMealThumb}
            className="img-fluid mb-4 rounded-4 hover-zoom"
          />
        </div>
      ))}
    </div>
  );
};

export default Meal;
