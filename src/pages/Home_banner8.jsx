import React from "react";
import { Link } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";

const Home_banner8 = () => {
  return (
    <div className="w-full flex flex-wrap justify-between">
      <img src="/images/b81.jpg" className="w-full p-4 md:p-0 md:w-1/2 h-160" />
      <div className="flex flex-col justify-center p-8 w-1/2">
        <span className="text-pink-500 rounded uppercase p-4">APPOINTMENT</span>
        <h1 className="text-6xl p-4 w-100">Visit Us</h1>
        <p className="p-4 text-lg md:text-xl w-100">
          If you come to our ladies salon Jujersaha Singhabhahinitala and go out
          with the feeling of shine, confidence, and beauty. Hiya's Beauty
          Parlour is your beauty sanctuary for a daily glow or a special
          occasion glam.
        </p>
        <WhatsAppButton> book a call</WhatsAppButton>
      </div>
    </div>
  );
};

export default Home_banner8;
