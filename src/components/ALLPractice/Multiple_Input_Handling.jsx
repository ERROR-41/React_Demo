import React, { useState } from "react";

const Multiple_Input_Handling = () => {
  const [formData, setFormData] = useState({
  });

  
  const handleChange=(e) => {
    const { name, value } = e.target
    setFormData((values)=>({...values,[name]:value}))
  }


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData)
  }


  return (
    <>
      <form className=" d-flex  flex-column gap-2 col-6"
      onSubmit={handleSubmit}>
        <div>
          Name:-
          <input
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
          />
        </div>

        <div>
          Email:-
          <input
            type="email"
            name="email"
            value={formData.email || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          Password:-
          <input
            type="password"
            name="password"
            value={formData.password || ""}
            onChange={handleChange}
          />
        </div>

        <div>
          Age:-
          <input
            type="number"
            name="age"
            value={formData.age || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          Phone:-
          <input
            type="number"
            name="phone"
            value={formData.phone || ""}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn  btn-sm bg-primary">
          Submit
        </button>
      </form>
    </>
  );
};

export default Multiple_Input_Handling;
