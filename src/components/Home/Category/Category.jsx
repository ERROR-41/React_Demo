import React from "react";
import { FaAngleRight } from "react-icons/fa";

const Category = () => {
  const categories = [
    { id: 1, title: "Books", description: "Books and educational materials", icon: "B", items: 10 },
    { id: 2, title: "Electronics", description: "Gadgets and tech accessories", icon: "E", items: 15 },
    { id: 3, title: "Fashion", description: "Clothing and accessories", icon: "F", items: 20 },
    { id: 4, title: "Home", description: "Furniture and home decor", icon: "H", items: 12 }
  ];

  return (
    <section className="container mx-auto my-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between px-4 mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0 relative">
          Browse Categories
          <span className="absolute -bottom-2 left-0 w-20 h-1 bg-pink-500"></span>
        </h2>
        <button className=" cursor-pointer text-white px-6 py-3  bg-pink-500 hover:bg-pink-600 transition-all duration-300 rounded-full text-sm font-medium shadow-md hover:shadow-pink-200 hover:shadow-lg transform hover:-translate-y-1">
          View All Categories
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="p-6 cursor-pointer border border-gray-200 rounded-2xl hover:shadow-pink-400 shadow-md hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-pink-100 to-blue-100 hover:scale-[1.02] group"
          >
            <div className="flex items-center justify-between mb-4  ">
              <div className="h-14 w-14  flex items-center justify-center rounded-full bg-pink-300  text-pink-500 font-bold text-xl group-hover:bg-pink-600/20 transition-colors  duration-300">
                {category.icon}
              </div>
              <span className="text-gray-800 bg-gray-50 border-1 border-pink-500 px-4 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                {category.items} items
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {category.title}
            </h3>
            <p className="text-gray-600 mb-5">{category.description}</p>
            <button className="text-pink-500 text-lg font-medium flex items-center hover:text-pink-600 transition-colors group-hover:translate-x-1 duration-300">
              Explore
              <FaAngleRight className="ml-2 group-hover:ml-3 transition-all" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
