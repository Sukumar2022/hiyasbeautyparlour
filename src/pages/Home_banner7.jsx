import React from "react";
import { Link } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";

const Home_banner7 = () => {
  return (
    <div className="p-10 w-full flex flex-col justify-around items-center gap-10">
      <div className="flex flex-col justify-around items-center">
        <span className="text-pink-500 p-1 rounded uppercase">
          testimonials
        </span>
        <h1 className="text-6xl text-center font-extrabold ">
          Love hearing from you
        </h1>
        <p className="text-xl mt-6">
          we value every opinion and look forward to hearing from you
        </p>
      </div>
      <div className="flex justify-center items-center gap-6 flex-wrap">
        <ReviewCard title="Absolutely amazing service!" r_text="Absolutely amazing service! The Moroccan bath and facial were so relaxing. The staff were kind and professional. Will definitely come back!" r_name="Rai Bag"/>
        <ReviewCard title="Affordable and high quality" r_text="Affordable and high quality. Loved the hair spa and pedicure combo. My hair felt soft and smooth. Great value for money!" r_name="Rima Bera"/>
        
      </div>
      <Link to='#'>
        <button className="d-btn"> read testimonial </button>
      </Link>
    </div>
  );
};

export default Home_banner7;
