import React from "react";
import SmallCard from "../components/SmallCard";

const Home_banner4 = () => {
  return (
    <div className="flex justify-center items-center p-2">
      <div className="w-full flex justify-around items-center flex-wrap bg-[#FFF] p-3 border border-pink-300">
        <div className="relative p-3 min-h-270 md:min-h-200">
          <span className="text-pink-500 p-1 rounded uppercase">Benifits</span>
          <h1 className="text-6xl w-84 md:w-110 font-extrabold ">
            Natural makeup for radiant skin.
          </h1>
          <p className="w-80 text-lg md:w-120 md:text-xl p-0 mt-3">
            Experience the beauty of skin makeup and luminous skin through our
            kind, dermatologically tested methods. At Hiya's Beauty Parlour, we believe in giving you a vibrant, radiant look with the
            help of premium brands and pure, organic products—glowy, fresh, and
            your skin’s natural remains intact.
          </p>
          <p className="font-bold md:text-xl w-80 mt-5">
            Lightweight Formulas Hydrating, Dewy Finish Skin-Friendly Natural
            Makeup
          </p>
          <div className="z-99 flex justify-center items-center flex-wrap gap-8">
            <SmallCard
              img_add="/images/imgi_10_rain.png"
              card_text="Lightweight & Breathable"
              img_h="h-15 w-15"
            />
            <SmallCard
              img_add="/images/imgi_11_bel.png"
              card_text="Dewy, Glowing Finish"
              img_h="h-15 w-15"
            />
            <SmallCard
              img_add="/images/imgi_12_icon3.png"
              card_text="Skin-Friendly Products"
              img_h="h-15 w-15"
            />
          </div>
          <img src="/images/b42.png" className="absolute bottom-0 left-3" />
        </div>
        <img src="/images/b41.jpg" className="mt-4 h-150 w-100 md:h-185 md:w-170 rounded" />
      </div>
    </div>
  );
};

export default Home_banner4;
