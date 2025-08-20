import { useEffect, useState } from "react";

const Discount = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    let targetDate = localStorage.getItem("discountTargetDate");

    if (!targetDate) {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + 30);
      localStorage.setItem("discountTargetDate", targetDate.toDateString);
    } else {
      targetDate = new Date(targetDate);
    }

    const calculateTimeLeft = () => {
      const different = targetDate - new Date();

      if (different > 0) {
        const days = Math.floor(different / (1000 * 60 * 60 * 24));
        const hours = Math.floor((different / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((different / (1000 * 60)) % 60);
        const seconds = Math.floor((different / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // Clear localStorage and reset timer when time is up
        localStorage.removeItem("discountTargetDate");
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    };


    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="my-12 sm:mx-8 md:mx-4 ">
      <div className="realtive  overflow-hidden h-100 bg-gradient-to-tl from-gray-800  to-blue-800 rounded-xl">
        <div className="max-w-full my-auto  w-7xl absolute flex flex-col justify-center items-center text-white p-8">
          <span className="my-4 text-sm font-bold px-3 py-1 bg-red-600 rounded-4xl ">
            Limited Time Offer
          </span>
          <h1 className=" text-center text-4xl md:text-6xl  font-bold text-shadow-2xs">
            SPECIAL DISCOUNT
          </h1>
          <p className=" my-4 text-center text-xl font md:text-xl text-shadow-2xs">
            Get 30% off on all products untill the offer expires!
          </p>

          <div className="flex gap-4 my-4">
            <div className="h-20 w-20 border-1 border-gray-50/50 flex items-center justify-center flex-col rounded-xl bg-gray-50/20 ">
              <h1 className="text-2xl font-bold">{timeLeft.days}</h1>
              <p className="text-xs">Days</p>
            </div>
            <div className="h-20 w-20 border-1 border-gray-50/50 flex items-center justify-center flex-col rounded-xl bg-gray-50/20 ">
              <h1 className="text-2xl font-bold">{timeLeft.hours}</h1>
              <p className="text-xs">Hour</p>
            </div>
            <div className="h-20 w-20 border-1 border-gray-50/50 flex items-center justify-center flex-col rounded-xl bg-gray-50/20 ">
              <h1 className="text-2xl font-bold">{timeLeft.minutes}</h1>
              <p className="text-xs">Mins</p>
            </div>
            <div className="h-20 w-20 border-1 border-gray-50/50 flex items-center justify-center flex-col rounded-xl bg-gray-50/20 ">
              <h1 className="text-2xl font-bold">{timeLeft.seconds}</h1>
              <p className="text-xs">secs</p>
            </div>
          </div>

          <button className=" shadow-xl hover:shadow-md text-yellow-600 font-bold px-6 py-3 bg-gray-50 rounded-4xl  ">
            shop now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Discount;
