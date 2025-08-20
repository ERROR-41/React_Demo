import { useState } from "react";


const List = ({title,list}) => {
  const list = ["mango", "jacklist", "banana", "apple"];

  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    <div className=" mx-5 my-5 ">
      <h1 className="text-4xl text-danger">{title} </h1>
      <ul className="list-disc ">
        {list.map((list, index) => {
          return (
            <li
              className={
                selectedIndex === index
                  ? "bg-green-300 pl-2 w-[8rem] py-1 my-1 rounded  text-white "
                  : " pl-2 py-1 my-1 "
              }
              onClick={() => setSelectedIndex(index)}
              key={list}
            >
              {list}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default List;
