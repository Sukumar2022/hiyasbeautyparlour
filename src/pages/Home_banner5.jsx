import React from "react";
import ServiceCard from "../components/ServiceCard";

const Home_banner5 = () => {
  return (
    <div className="bg-green-950 h-auto w-full relative flex flex-col justify-center items-center gap-10 p-7">
      <img
        src="/images/imgi_79_service-top-left.png"
        className="absolute top-0 left-0 h-100 w-100"
      />
      <div className="flex flex-col justify-center items-center gap-10 p-10 text-white">
        <span className="text-pink-500 p-1 rounded uppercase">our services</span>
        <h1 className="text-5xl md:text-6xl text-center font-extrabold ">
          Welcome to <br /> Hiya's Beauty Parlour
        </h1>
        <p className="w-90 text-center md:w-200">
          Goal to assist you in both looking and feeling great. Our team, with a
          combined 6+ years of experience and 150+ happy clients is ready to
          offer you a very comfortable, accurate, and luxurious time. We are
          more than a salon—we are the place where all your beauty needs are
        </p>
        <ul className="text-2xl text-center">
            <li className="font-bold capitalize">Hair care & styling</li>
            <li className="font-bold capitalize">Nail care & manicure</li>
            <li className="font-bold capitalize">Hena Art & Desiging</li>
            <li className="font-bold capitalize">Luxuary Facials</li>
            <li className="font-bold capitalize">Natural Makeup</li>
            <li className="font-bold capitalize">Bridal glam</li>
            <li className="font-bold capitalize">Waxing & Spa</li>
        </ul>
      </div>
      <div className="services min-h-200 w-full flex justify-around items-center flex-wrap gap-5 p-9">
        <ServiceCard style='bg-[url("/images/b61.jpg")] relative bg-cover bg-center h-90 md:h-100 w-75 rounded-t-full' title='hair care'/>
        <ServiceCard style='bg-[url("/images/b62.jpg")] relative bg-cover bg-center h-90 md:h-100 w-75 rounded-t-full' title='mehendi design'/>
        <ServiceCard style='bg-[url("/images/b63.jpg")] relative bg-cover bg-center h-90 md:h-100 w-75 rounded-t-full' title='natural makeup'/>
        <ServiceCard style='bg-[url("/images/b64.jpg")] relative bg-cover bg-center h-90 md:h-100 w-75 rounded-t-full' title='waxing services'/>
        <ServiceCard style='bg-[url("/images/b65.jpg")] relative bg-cover bg-center h-90 md:h-100 w-75 rounded-t-full' title='nail care'/>
        <ServiceCard style='bg-[url("/images/b66.jpg")] relative bg-cover bg-center h-90 md:h-100 w-75 rounded-t-full' title='facial'/>
      </div>
    </div>
  );
};

export default Home_banner5;
