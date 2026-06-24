import React, { useState } from 'react'
import { Link } from "react-router-dom";
const Features = () => {
  const [activeFeature, setActiveFeature] = useState(null);
  const features = [
    {
      id: 1,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Cutting-Edge Equipment",
      description:
        "Experience fitness with our state-of-the-art equipment featuring the latest technology, ergonomic designs, and premium quality for optimal performance and results.",
      image:
        "https://images.unsplash.com/photo-1517963879433-6ad2b056d712"
    },

    {
      id: 2,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Accessible 24/7",
      description:
        "Your fitness journey doesn't stop when the sun sets. Enjoy unlimited access to our facilities 24 hours a day, 7 days a week.",
      image:
        "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1740&q=80",
    },

    {
      id: 3,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-3.31 0-6 2.69-6 6h12c0-3.31-2.69-6-6-6z" />
        </svg>
      ),
      title: "Elite Personal Training",
      description:
        "Our certified trainers bring expertise and personalized attention to help you achieve your goals faster.",
      image:
        "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1740&q=80",
    },

    {
      id: 4,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="black">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 12h16M4 16h10M4 20h16a2 2 0 002-2v-6a2 2 0 00-2-2h-4" />
        </svg>
      ),
      title: "Flexible Membership Plans",
      description:
        "Choose from a variety of membership plans designed to fit your lifestyle and fitness goals.",
      image:
        "https://images.unsplash.com/photo-1576678927484-cc907957088c"
    },

    {
      id: 5,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M11 17h2M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </svg>
      ),
      title: "Supportive Community",
      description:
        "Join a motivating community of fitness enthusiasts who inspire each other.",
      image:
        "https://images.unsplash.com/photo-1599058917212-d750089bc07e"
    },
    {
      id: 6, // unique numeric id
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="black"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0-6C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
          />
        </svg>
      ),
      title: "Customized Programs",
      description:
        "Personalized fitness programs tailored to your goals and preferences.",
      image:
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
    },
  ];


  return (
    <div id='features' className='py-24 bg-gray-50 overflow-hidden'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <div className='flex items-center justify-center mb-4'>
            <div className='h-0.5 w-8 bg-red-600 mr-3'></div>
            <span className='text-red-600 font-semibold text-sm tracking-wider uppercase'>
              Premium Experience
            </span>
            <div className='h-0.5 w-8 bg-red-600 ml-3'></div>
          </div>

          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6'>
            Why Choose <span className='text-red-600'>FITELITE</span>
          </h2>

          <p className='max-w-2xl mx-auto text-gray-600 text-lg'>
            We combine luxury amenities with professional guidance to create the ultimate fitness experience
          </p>
        </div>

        <div className='relative mt-20'>

          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>

            <div className='lg:col-span-1'>
              <div className='sticky top-32 space-y-1'>

                {/* map method */}
                {features.map((feature) => {
                  return (
                    <div
                      key={feature.id}
                      className={`group relative p-5 rounded-xl transition-all duration-300 cursor-pointer ${activeFeature === feature.id
                        ? "bg-white shadow-xl border-l-4 border-red-600"
                        : "hover:bg-white/70"
                        }`}
                      onMouseEnter={() => setActiveFeature(feature.id)}
                      onClick={() => setActiveFeature(feature.id)}
                    >
                      <div className='flex items-start'>
                        <div className={`p-3 rounded-lg transition-all duration-300`}>
                          {feature.icon}
                        </div>

                        <div className='ml-4'>
                          <h3 className={`text-lg font-semibold transition-all duration-300 
                          }
                          ${activeFeature === feature.id ?
                              "text-red-600"
                              : "text-gray-900"
                            }
                            `}>
                            {feature.title}
                          </h3>

                          <p className='text-gray-600 text-sm ml-1 line-clamp-2'>
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}

              </div>
            </div>

            <div className='lg:col-span-2 relative h-[500px] lg:h-auto'>
              <div className='w-full h-full rounded-2xl overflow-hidden shadow-2xl'>

                {/* map method */}
                {features.map((feature) => {
                  if (activeFeature !== feature.id) return null;
                  return (
                    <div
                      key={feature.id}
                      className={`absolute inset-0 transition-all duration-700 transform
                        ${activeFeature === feature.id ?
                          "opacity-100 translate-x-0"
                          : "opacity-0 translate-x-0"
                        }
                        `}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent z-10"></div>

                      <img
                        src={feature.image}
                        alt=""
                        className="w-full h-full object-cover rounded"
                      />

                      <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {feature.title}
                        </h3>

                        <p className="text-gray-200">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}


                {/* default img if nothing is selected */}
                {!activeFeature && (
                  <div className='absolute inset-0'>
                    <div className='absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10'>

                      <img src="https://images.unsplash.com/photo‑1621937223994‑6c2b9e5c7850?auto=format&fit=crop&w=1740&q=80"
                        alt="" className='w-full h-full object-cover rounded-full' />

                      <div className='absolute bottom-6 left-6 right-0 p-0 z-20 '>
                        <h3 className='text-2xl font-bold text-white mb-2'>
                          Discover our Premium Features
                        </h3>

                        <p className='text-gray-200'>
                          {" "}
                          Hover over any feature to learn more about what makes FITELITE special
                        </p>
                      </div>

                    </div>
                  </div>
                )
                }



              </div>
            </div>

          </div>

          {/* State section */}
          <div className='mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 '>

            <div className='p-6 bg-white rounded-xl shadow-sm text-center'>
              <div className='text-red-600 text-4xl font-bold mb-1'>100+</div>
              <p className='text-gray-600 '>Fitness Classes</p>
            </div>

            <div className='p-6 bg-white rounded-xl shadow-sm text-center'>
              <div className='text-red-600 text-4xl font-bold mb-1'>24/7</div>
              <p className='text-gray-600 '>Access</p>
            </div>

            <div className='p-6 bg-white rounded-xl shadow-sm text-center'>
              <div className='text-red-600 text-4xl font-bold mb-1'>500+</div>
              <p className='text-gray-600 '>Expert Trainers</p>
            </div>

            <div className='p-6 bg-white rounded-xl shadow-sm text-center'>
              <div className='text-red-600 text-4xl font-bold mb-1'>1000+</div>
              <p className='text-gray-600 '>Happy Members</p>
            </div>

          </div>

          {/* call to action */}
          
         
<div className="text-center mt-20">
  <Link to="/membership">
    <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full transition-all hover:scale-105 duration-300">
      Explore Our Membership Plan →
    </button>
  </Link>
</div>
        </div>
      </div>
    </div>
  )
}

export default Features
