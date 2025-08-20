import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FaShippingFast, FaLock, FaHeadset, FaTags } from "react-icons/fa";

const Features = () => {
  return (
    <div className="sm:px-8 md:px-0 mt-8 mg-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Card 1 */}
      <div
        className="p-6 border-2 bg-white hover:shadow-red-400/50 hover:border-red-400 border-gray-300 rounded-2xl hover:bg-gradient-to-t
      hover:from-red-100/20 hover:to-red-200/50 hover:shadow-lg flex flex-col justify-center items-center transition-all duration-300 "
      >
        <div className="">
          <FaShippingFast className="mb-4 text-red-400" size={56} />
        </div>
        <h3 className="mb-4 text-2xl font-bold text-gray-800">Fast Shipping</h3>
        <p className="font-normal text-center max-w-full w-70 text-base text-gray-700">
          Get your orders delivered quickly and efficiently.
        </p>
      </div>

      {/* Card 2 */}
      <div
        className="p-6  border-2 bg-white hover:shadow-blue-400/50 hover:border-blue-400 border-gray-300 rounded-2xl hover:bg-gradient-to-t 
      hover:from-blue-200/20 hover:to-blue-300/50 hover:shadow-lg  flex flex-col justify-center items-center transition-all duration-300 hover:animate-jump"
      >
        <FaLock className="mb-4 text-blue-400" size={56} />
        <h3 className="mb-4 text-2xl font-bold text-gray-800">
          Secure Payment
        </h3>
        <p className="font-normal text-center max-w-full w-70 text-base text-gray-700">
          Enjoy safe and secure payment options for your convenience.
        </p>
      </div>

      {/* Card 3 */}
      <div
        className="p-6 border-2 bg-white hover:shadow-green-400/50 hover:border-green-400 border-gray-300 rounded-2xl hover:bg-gradient-to-t 
      hover:from-green-100/20 hover:to-green-200/50 hover:shadow-lg flex flex-col justify-center items-center transition-all duration-300 hover:animate-jump"
      >
        <FaHeadset className="mb-4 text-green-400" size={56} />
        <h3 className="mb-4 text-2xl font-bold text-gray-800">24/7 Support</h3>
        <p className="font-normal text-center max-w-full w-70 text-base text-gray-700">
          Our team is available around the clock to assist you.
        </p>
      </div>

      {/* Card 4 */}
      <div
        className="p-6  border-2 bg-white  hover:shadow-yellow-400/50 hover:border-yellow-400 border-gray-300 rounded-2xl hover:bg-gradient-to-t
      hover:from-yellow-100/20 hover:to-yellow-200/50 hover:shadow-lg flex flex-col justify-center items-center transition-all duration-300 hover:animate-jump"
      >
        <FaTags className="mb-4 text-yellow-400" size={56} />
        <h3 className="mb-4 text-2xl font-bold text-gray-800">
          Exclusive Offers
        </h3>
        <p className="font-normal text-center max-w-full w-70 text-base text-gray-700">
          Unlock special deals and discounts just for you.
        </p>
      </div>
    </div>
  );
};

export default Features;
