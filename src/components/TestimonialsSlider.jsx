import React, { useState, useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Yoga Enthusiast",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&w=200&h=200",
    feedback:
      "The trainers are amazing! Their guidance transformed my workouts and helped me achieve my goals faster than I imagined.",
  },
  {
    name: "Michael Smith",
    role: "Bodybuilding Athlete",
    image: "https://images.unsplash.com/photo-1583500178753-464599364366?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    feedback:
      "Professional environment with top-notch trainers. Highly recommend to anyone serious about fitness.",
  },
  {
    name: "Emily Davis",
    role: "Fitness Beginner",
    image: "https://images.unsplash.com/photo-1557864709-3cf4f3398f8d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    feedback:
      "I love the variety of classes and personalized attention. Each session is motivating and enjoyable!",
  },
  {
    name: "John Carter",
    role: "HIIT Enthusiast",
    image: "https://images.unsplash.com/photo-1744551154623-4b5336e95c28?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    feedback:
      "Amazing experience! Trainers are very professional and the gym environment keeps me motivated.",
  },
];

const TestimonialsSlider = () => {   // ✅ FIXED NAME
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const nextSlide = () => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };
    timeoutRef.current = setTimeout(nextSlide, 5000);
    return () => clearTimeout(timeoutRef.current);
  }, [current]);

  const prevTestimonial = () => {
    clearTimeout(timeoutRef.current);
    setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  };

  const nextTestimonial = () => {
    clearTimeout(timeoutRef.current);
    setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 text-center relative">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 text-lg mb-12">
          Hear directly from our members about their experience and results.
        </p>

        <div className="relative bg-white rounded-2xl border border-gray-200 shadow-2xl p-10 flex flex-col items-center text-center transition-transform duration-700">
          <img
            src={testimonials[current].image}
            alt={testimonials[current].name}
            className="w-24 h-24 rounded-full object-cover mb-6 border-4 border-red-600"
          />
          <p className="text-gray-700 italic text-lg mb-6 max-w-xl">
            "{testimonials[current].feedback}"
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">
            {testimonials[current].name}
          </h3>
          <span className="text-red-600 font-medium">
            {testimonials[current].role}
          </span>

          <button
            onClick={prevTestimonial}
            className="absolute left-[-1.5rem] top-1/2 transform -translate-y-1/2 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 hover:scale-110 transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-[-1.5rem] top-1/2 transform -translate-y-1/2 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 hover:scale-110 transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="flex justify-center mt-8 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                current === index ? "bg-red-600" : "bg-gray-300"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;   // ✅ FIXED EXPORT