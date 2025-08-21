import React from 'react';
import { useForm } from 'react-hook-form';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import Swal from 'sweetalert2';
import SectionTitle from '../../components/SectionTitle/SectionTitle';

const ContactUs = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    // You would typically handle form submission here, e.g., send to an API
    console.log(data);

    // Show a success message
    Swal.fire({
      icon: 'success',
      title: 'Message Sent!',
      text: 'Thank you for your message. We will get back to you shortly.',
    });

    // Reset the form
    reset();
  };

  return (
    <div className="py-12 md:py-20">
      <SectionTitle subHeading={"Send Us a Message"} heading={"Contact Us"} />

      <div className="container mx-auto p-4">
        {/* Contact info and form section */}
        <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
          {/* Left Side: Contact Information */}
          <div className="w-full md:w-1/2 p-6 bg-gray-100 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Our Details</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <FaPhone className="text-xl text-[#D1A054]" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p>+88 123456789</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-xl text-[#D1A054]" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p>contact@bistroboss.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-xl text-[#D1A054]" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p>123 ABS Street, Uni 21, Bangladesh</p>
                </div>
              </div>
            </div>
            
            {/* You can add a map here if you like */}
            <div className="mt-8">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.7424683072224!2d89.5663737149595!3d22.697479785121338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff9147e4c5b169%3A0x89799298c414d7a8!2sKhulna%20University!5e0!3m2!1sen!2sbd!4v1628178864704!5m2!1sen!2sbd"
                className="w-full h-64 rounded-lg"
                allowFullScreen="" 
                loading="lazy"
                title="Bistro Boss Location"
              ></iframe>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="w-full md:w-1/2 p-6 bg-gray-100 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Send Us a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  {...register("name", { required: true })}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Your Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", { required: true })}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Your Message</label>
                <textarea
                  placeholder="Write your message here..."
                  {...register("message", { required: true })}
                  className="w-full p-3 h-32 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D1A054]"
                ></textarea>
              </div>
              <button
                type="submit"
                className="flex items-center gap-2 bg-[#D1A054] text-white py-3 px-6 rounded-lg font-semibold"
              >
                Send Message <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;