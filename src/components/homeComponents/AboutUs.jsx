import { Star } from "lucide-react";
import React from "react";

const AboutUs = () => {
  return (
    <section className="px-20 py-24 bg-orange-200 text-black">
      <div>
        <h2 className="mb-15 text-5xl font-bold text-center">About Us</h2>
      </div>

      <div className="w-3/5 mx-auto">
        <p className="text-2xl italic text-center mb-15">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
          deserunt voluptatem facere et veniam unde ad itaque molestias est hic?
          Culpa autem eligendi provident molestias necessitatibus debitis
          minima? Temporibus, consectetur?
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 w-2/5 mx-auto">
        <div className="border-r-2">
          <p className="text-3xl font-semibold text-center mb-2">200+</p>
          <p className="text-lg italic text-center">Clients served</p>
        </div>

        <div className="border-r-2">
          <p className="text-3xl font-semibold text-center mb-2">10+</p>
          <p className="text-lg italic text-center">countries visited</p>
        </div>
        <div>
          <p className="text-3xl font-semibold text-center mb-2 flex items-center justify-center">
            4.5 <Star />
          </p>
          <p className="text-lg italic text-center">ratings achieved</p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
