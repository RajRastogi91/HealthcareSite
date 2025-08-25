import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager at TechCorp",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    feedback:
      "This platform completely changed the way we manage our projects. The UI is clean, and the workflow is seamless. Highly recommended!"
  },
  {
    id: 2,
    name: "Michael Smith",
    role: "CEO at StartupX",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    feedback:
      "We’ve seen massive improvements in collaboration after switching to this tool. It’s intuitive and easy for the whole team."
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Designer at Creatives Studio",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    feedback:
      "I love the minimal design and responsiveness. It adapts perfectly to our needs and feels modern!"
  },
];

const TestimonialCarousel = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <div className="relative max-w-3xl mx-auto px-6 py-12">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
          Our patients feedback about us
        </h2>
        <p className="text-gray-500 mt-2">
          their impression after using this application
        </p>
        <div className="w-12 h-1 bg-blue-600 mx-auto mt-3 rounded-full" />
      </div>
      {/* Testimonial Card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center transition-all duration-500">
        <img
          src={testimonials[current].image}
          alt={testimonials[current].name}
          className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-gray-100 shadow-md"
        />
        <p className="text-lg text-gray-700 italic mb-6">
          “{testimonials[current].feedback}”
        </p>
        <h3 className="text-xl font-semibold text-gray-900">
          {testimonials[current].name}
        </h3>
        <p className="text-sm text-gray-500">{testimonials[current].role}</p>
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border rounded-full shadow-md p-3 hover:bg-gray-100 transition"
      >
        <ChevronLeft className="w-6 h-6 text-gray-700" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border rounded-full shadow-md p-3 hover:bg-gray-100 transition"
      >
        <ChevronRight className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  );
};

export default TestimonialCarousel;
