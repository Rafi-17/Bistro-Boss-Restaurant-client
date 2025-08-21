import React from "react";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import featuredImg from "../../../assets/home/featured.jpg";
import "./Featured.css";
import CommonButton from "../../../components/CommonButton/CommonButton";

const Featured = () => {
  return (
    <div className="featured-item text-white pt-8 my-20 bg-fixed">
      <div className="bg-black opacity-70 bg-blend-overlay">
        <SectionTitle
          subHeading={"check it out"}
          heading={"Featured Item"}
        ></SectionTitle>
        <div className="
          flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16
          pt-8 md:pt-12 pb-12 md:pb-20 px-6 md:px-12 lg:px-36
        ">
          <div className="flex-1 mb-6 md:mb-0">
            <img src={featuredImg} alt="Featured item" className="w-full" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm md:text-base lg:text-lg">
              March 20, 2023
            </h3>
            <h3 className="uppercase text-lg md:text-xl lg:text-2xl mt-2 mb-4">
              Where can i get some?
            </h3>
            <p className="text-sm md:text-base">
              Indulge in our new seasonal dish, the Seared Salmon with Lemon-Dill Sauce.
              It's a perfect blend of fresh, vibrant flavors that will elevate your dining experience.
            </p>
            <div className="mt-0 md:mt-6">
              <CommonButton title={"Read More"}></CommonButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;