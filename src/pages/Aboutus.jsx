import React from "react";
import Home_banner7 from "./Home_banner7";

const Aboutus = () => {
  return (
  <>
    <div className="flex justify-around items-center flex-wrap p-10">
      <div>
        <span className="text-pink-500 p-1 rounded uppercase">
          testimonials
        </span>
        <h1 className="text-6xl font-extrabold w-90  md:w-120">
          Our customer says
        </h1>
        <p className="text-xl mt-6 w-90 md:w-130">
          Find out more why women all over Jujersaha come to Hiya's Beauty Parlour to get expert treatment, have a nice time and go away with beautiful results.
        </p>
      </div>
      <img src="/images/a1.jpeg" className="h-140 w-140 rounded-bl-4xl rounded-tr-4xl "></img>
    </div>
    <Home_banner7/>
    </>
  );
};

export default Aboutus;
