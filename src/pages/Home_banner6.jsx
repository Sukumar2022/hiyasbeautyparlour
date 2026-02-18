import React from "react";
import { Link } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";

const Label = ({ text }) => {
  return (
    <div className="p-3 w-90 md:w-110 bg-gray-300 rounded-2xl capitalize">
      <i></i>
      <p className="text-lg w-80"> <i class="ri-check-line"></i> {text} </p>
    </div>
  );
};

const Home_banner6 = () => {
  return (
    <div className="flex justify-center items-center p-2">
      <div className="w-full flex justify-around items-center flex-wrap bg-[#FFF] p-3 border border-pink-300">
        <div className="relative p-3 min-h-150">
          <span className="text-pink-500 p-3 rounded uppercase">
            The Hiya's Beauty parlour difference
          </span>
          <h1 className="text-5xl w-90 p-3 md:text-6xl md:w-110 font-extrabold ">Why Choose Us?</h1>
          <p className="w-90 md:w-130 text-lg md:text-xl p-3">
            We believe in the fact that beauty is a personal thing, and this is
            why we make every experience personal to you. Our qualified
            practitioners will help you to flourish with confidence by combining
            the old and the new, and all that is trending.
          </p>
          <p className="font-bold text-lg md:text-xl p-3">
            Personalized Beauty Experience <br />
            Soothing, Luxurious Ambiance <br />
            Top-Quality Products <br />
            Affordable Pampering for Every Woman <br />
          </p>
          <p className="w-90 md:w-110 p-3">
            Book your appointment today and discover why we’re a top-rated
            ladies salon Mussafah trusted by women across the UAE.
          </p>
          <div className="z-99 flex justify-center flex-col flex-wrap gap-2">
            {/* declare up  */}
            <Label text="personalized beauty experience" />
            <Label text="skilled hands, professional techniques and a love for beauty" />
            <Label text="fully air condition environment in salon" />
            <Label text="pampering, adjusted to your budget- because you are worth it." />
          </div>
          <WhatsAppButton> Online booking </WhatsAppButton>
        </div>
        <img src="/images/facial.jpg" className="h-140 w-90 md:h-150 md:w-170 rounded" />
      </div>
    </div>
  );
};

export default Home_banner6;
