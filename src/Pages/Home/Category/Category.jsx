import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import './category.css'

import slide1 from "../../../assets/home/slide1.jpg";
import slide2 from "../../../assets/home/slide2.jpg";
import slide3 from "../../../assets/home/slide3.jpg";
import slide4 from "../../../assets/home/slide4.jpg";
import slide5 from "../../../assets/home/slide5.jpg";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";

const Category = () => {
  const slides = [
  { image: slide1, title: 'Salads' },
  { image: slide2, title: 'Pizza' },
  { image: slide3, title: 'Soup' },
  { image: slide4, title: 'Cake' },
  { image: slide5, title: 'Salads' },
];
  return (
    <section className="px-4">
      <SectionTitle subHeading={"From 11:00am to 10:00pm"} heading={"Order Online"}></SectionTitle>
      <Swiper
        // The key change is here
        breakpoints={{
          // Mobile devices (min-width: 0)
          0: {
            slidesPerView: 1,
            spaceBetween: 0, // Set spacing to 0 for a single slide to fill the view
            centeredSlides: true, // This is the crucial prop to center the slide
          },
          // Tablets (min-width: 550px)
          550: {
            slidesPerView: 2,
            spaceBetween: 20,
            centeredSlides: false, // Don't need to center when more than one slide is visible
          },
          // Large tablets and laptops (min-width: 768px)
          768: {
            slidesPerView: 3,
            spaceBetween: 30,
            centeredSlides: false,
          },
          // Desktops and larger (min-width: 1024px)
          1024: {
            slidesPerView: 4,
            spaceBetween: 30,
            centeredSlides: false,
          },
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper mb-24"
      >{
        slides.map((slide,idx)=>(
            <SwiperSlide key={idx}>
            <img className="w-[230px] h-[300px] lg:w-[300px] lg:h-[400px]" src={slide.image} alt="Salads" />
            <h3 className="text-xl md:text-2xl lg:text-4xl text-white uppercase text-center absolute bottom-6">{slide.title}</h3>
          </SwiperSlide>
        ))
      }
      </Swiper>
    </section>
  );
};

export default Category;