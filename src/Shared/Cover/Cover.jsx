import React from "react";
import { Parallax } from 'react-parallax';

const Cover = ({img,title,subTitle}) => {
  return (
    <Parallax
        blur={{ min: -50, max: 50 }}
        bgImage={img}
        bgImageAlt="the dog"
        strength={-200}
    >
        <div className="hero h-[300px] md:h-[400px] lg:h-[600px]">
      <div className="hero-overlay"></div>
      <div className="hero-content w-full text-neutral-content text-center mx-auto">
        <div className="w-[95%] md:w-[550px] lg:w-[768px] bg-[rgba(21,21,21,0.6)] py-4 px-2 md:py-8 md:px-8 lg:py-20 lg:px-20">
          <h1 className="mb-5 text-2xl md:text-4xl lg:text-5xl font-bold uppercase">{title}</h1>
          <p className="text-xs md:text-base mb-5">{subTitle}</p>
        </div>
      </div>
    </div>
    </Parallax>
    
  );
};

export default Cover;
