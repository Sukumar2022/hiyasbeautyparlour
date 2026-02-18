import React from "react";
import WhatsAppButton from "../components/WhatsAppButton";
import { motion } from "motion/react";

const Home_banner1 = () => {
  return (
    <div className="min-h-[80vh] w-full flex justify-around items-center flex-wrap bg-[#faede370] relative">
      <div className="lg:w-1/2 p-8">
        <motion.h1 className="text-3xl text-left w-90 md:text-5xl font-bold mb-4 text-black md:w-full border-b-2 border-red-200 pb-3" initial={{ opacity: 0, y:-50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          Discover the New You with Hiya's Beauty Parlour, Best Beauty Salon in
          Panchla
        </motion.h1>
        <motion.p className="w-85 text-lg md:text-xl mb-6 text-black md:w-full" initial={{ opacity: 0, y:50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
          Step into a realm where beauty meets luxury and each detail is
          accomplished with accuracy and love. At <span className="font-bold">Hiya's Beauty Parlour</span>, the most
          reliable <span className="font-bold"> ladies salon in Dhulagori, Howrah.</span> we combine the two
          elements (science & art) to reveal your authentic beauty.<span className="font-bold">Located in
          Jujersaha Singhabahibitala,</span> the result of the work of our expert
          technicians is that every call becomes a calming, invigorating, and
          memorable experience at our beauty salon in <span className="font-bold">Jujersaha.</span>
        </motion.p>
        <div className="flex gap-4">
          <WhatsAppButton> Book Now </WhatsAppButton>
          <button className="bg-pink-300 text-black rounded p-4 cursor-pointer">
            Learn More
          </button>
        </div>
        <div className="flex gap-8 mt-8 text-xl flex-wrap text-red-400 font-bold">
            <p className="w-70">6+ <br/> Year experience</p>
            <p>150+ <br/> Happy Customers</p>
        </div>
      </div>
      <div className="h-150 w-110 flex justify-center items-center px-3 py-6">
        <img src="/images/b11.png" className="h-130 w-100 lg:h-140 lg:w-140 rounded-2xl z-10" />
      </div>
      <img src="/images/b12.png" className="absolute bottom-0 right-0 "></img>
    </div>
  );
};

export default Home_banner1;
