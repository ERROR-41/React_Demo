import { useState } from "react";
import React from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

return (
    <div className="flex rounded-full flex-col items-center justify-center min-h-[300px] bg-gradient-to-r from-indigo-500 to-purple-600 p-8  shadow-xl">
        <h1 className="text-4xl font-bold text-white mb-6">Counter: {counter}</h1>
        <div className="text-8xl font-bold text-white mb-8">{counter}</div>
        <div className="flex items-center gap-4">
            <button
                className="px-8 py-3 bg-green-400 rounded-full hover:bg-green-500 text-gray-900 font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center"
                onClick={() => setCounter(counter + 1)}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Increase
            </button>
            <button
                className="px-8 py-3 bg-red-400 hover:bg-red-500 text-gray-900 font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center"
                onClick={() => counter > 0 && setCounter(counter - 1)}
                disabled={counter <= 0}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                Decrease
            </button>
        </div>
        <button
            className="mt-4 rounded-full px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold transition-all transform hover:scale-105 shadow-lg"
            onClick={() => setCounter(0)}
        >
            Reset
        </button>
    </div>
);
};

export default Counter;
