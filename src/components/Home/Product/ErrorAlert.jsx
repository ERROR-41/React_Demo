import React from "react";
import { LuTriangleAlert } from "react-icons/lu";

const ErrorAlert = ({errors}) => {
  return (
    <div className="py-12">
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-8 max-w-lg mx-auto shadow-lg">
        <div className="w-16 h-16 text-red-500 mx-auto mb-4">
          <LuTriangleAlert size={64} />
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">
         {errors}
        </h3>
        <p className="text-gray-600 text-center mb-4">
          We're experiencing technical difficulties. Please try again later or
          contact support.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="w-full py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-300 font-medium"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default ErrorAlert;
