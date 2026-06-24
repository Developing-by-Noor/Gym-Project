import React from 'react';

const Trainers = () => {

  const trainers = [
    {
      name: "Daniel Carter",
      role: "HIIT Trainer",
      image: "https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "2+ years of experience in high-intensity interval training and fat loss programs",
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
    {
      name: "Emily Watson",
      role: "Pilates Instructor",
      image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1470&q=80",
      bio: "Certified Pilates coach focused on flexibility, posture, and core strength",
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
    {
      name: "Ryan Mitchell",
      role: "Bodybuilding Coach",
      image: "https://images.unsplash.com/photo-1604480133435-25b86862d276?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "Expert in muscle building, strength training, and competition prep",
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
    {
      name: "Sophia Khan",
      role: "Zumba Trainer",
      image: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "Energetic Zumba instructor helping clients stay fit through dance workouts",
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
    {
      name: "Ethan Theo",
      role: "Powerlifting Coach",
      image: "https://images.unsplash.com/photo-1669322779651-5ca89652492e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "Specialist in heavy lifting techniques and strength progression plans",
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
    {
      name: "James Walker",
      role: "Functional Fitness Trainer",
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=1470&q=80",
      bio: "Focuses on mobility, balance, and real-life strength training routines",
      instagram: "#",
      facebook: "#",
      twitter: "#",
    },
  ];

  return (
    <div id='trainers' className='py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div>
          <h2 className='text-3xl font-bold text-center text-gray-900'>Our Expert Trainers</h2>
          <p className='mt-4 text-lg text-center text-gray-600'>
            Meet our team of certified professionals dedicated to helping you achieve your fitness goals.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10'>
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className='bg-gray-50 rounded-lg overflow-hidden shadow-md py-4 hover:shadow-xl transition duration-300 max-w-md mx-auto'
            >
              <div className='h-64 overflow-hidden rounded-t-lg'>
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className='w-full h-full object-cover transition duration-500 hover:scale-105'
                />
              </div>
              <div className='p-5 text-center'>
                <h3 className='text-xl font-semibold mb-1 text-gray-800'>{trainer.name}</h3>
                <div className='text-red-600 font-medium mb-2'>{trainer.role}</div>
                <p className='text-gray-600 mb-4 text-sm'>{trainer.bio}</p>
                <div className='flex justify-center space-x-4'>
                  <a href={trainer.instagram} className='text-gray-400 hover:text-red-600 transition duration-300'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zm8.75 2a.75.75 0 110 1.5.75.75 0 010-1.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" />
                    </svg>
                  </a>
                  <a href={trainer.facebook || "#"} className='text-gray-400 hover:text-red-600 transition duration-300'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 align-middle" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                    </svg>
                  </a>
                  <a href={trainer.twitter || "#"} className='text-gray-400 hover:text-red-600 transition duration-300'>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 align-middle" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center mt-12'>
          <a
            href="#"
            className='inline-block border-2 border-red-600 hover:bg-red-600 hover:text-white px-6 py-3 rounded-md font-medium transition duration-300'
          >
            Book a Training Session
          </a>
        </div>

      </div>
    </div>
  );
}

export default Trainers;