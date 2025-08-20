import React, { useState } from "react";

const Employee = () => {
  const employeeArr = [
    { name: "Jhon", age: 20 },
    { name: "Mr.X", age: 24 },
  ];
  const [employee, setEmployee] = useState(employeeArr);

  const handleClick = () => {
    setEmployee(
      // employee.map((emp) => emp.name === "Jhon" ? { ...emp, age: 30 } : emp)
      employee.map((emp)=>emp.name==="Mr.X"?{...emp,name:"MD.Omar"}:emp)
    );
  };
  return (
    <div>
      <ul>
        {employee.map((emp, index) => (
          <li key={index}>
            Name:{emp.name} age:{emp.age}
          </li>
        ))}
      </ul>
      <button onClick={handleClick} className="ms-4 btn btn-primary">
        Click Me Update Age
      </button>
    </div>
  );
};

export default Employee;
