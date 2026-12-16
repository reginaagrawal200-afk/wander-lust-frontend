import React from "react";
import CustomButton from "../common/CustomButton";

const Hero = () => {
  return (
    <section className="relative">
      {/* for image */}
      <div className="h-[89.7dvh] overflow-hidden flex items-start">
        <img
          src="/heroImage.jpg"
          className="w-full"
          alt="WanderLust Hero Image"
        />
      </div>

      {/* overlay */}
      <div className="h-[89.7dvh] w-full bg-black absolute top-0 opacity-30"></div>

      {/* content */}
      <div className="absolute top-0 h-[89.7dvh] flex items-center ">
        <div className="w-3/5 text-black ml-20">
          <h1 className="text-5xl font-bold mb-6">
            Plan your trip with WanderLust.
          </h1>
          <p className="text-2xl mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. At
            praesentium amet qui, nostrum ducimus ratione a sunt quaerat, quia
            incidunt repudiandae ipsam ea enim rerum explicabo tempore
            reiciendis eius. Nesciunt.
          </p>
          <CustomButton
            text="Register Now"
            link="/register"
            more="bg-red-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
