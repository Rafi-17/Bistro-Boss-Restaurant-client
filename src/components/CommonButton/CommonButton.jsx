import React from "react";

const CommonButton = ({title}) => {
  return (
    <button className="uppercase border-b-[3px] text-lg font-semibold rounded-b-lg px-7 py-4 mt-6 ">
      {title}
    </button>
  );
};

export default CommonButton;
