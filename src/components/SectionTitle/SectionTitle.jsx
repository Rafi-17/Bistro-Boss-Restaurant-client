
const SectionTitle = ({heading, subHeading}) => {
    return (
        <div className="
  mx-auto text-center my-4
  w-11/12 md:w-1/2 lg:w-1/3 mb-10
">
    {/* Subheading with responsive text size */}
    <p className="
      text-[#D99904] text-center italic mb-2 md:mb-4
      text-sm md:text-base
    ">
      ---{subHeading}---
    </p>
    
    {/* Heading with responsive text size and border */}
    <h3 className="
      text-2xl md:text-4xl
      text-center uppercase py-4 border-y-4
    ">
      {heading}
    </h3>
</div>
    );
};

export default SectionTitle;