import React from 'react'

const About = () => {
  return (
    <div id='about' className='py-20 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>

          {/* Text Section */}
          <div className='order-2 lg:order-1'>
            <h2 className='text-3xl font-bold mb-6'>
              About <span className='text-red-600'>FITELITE</span>
            </h2>

            <p className='text-lg text-gray-600 mb-6'>
              Founded in 2023, FitLife has grown to become the premier fitness destination in the region.
              Our mission is to help individuals of all fitness levels achieve their health and wellness goals
              in a supportive and motivating environment.
            </p>

            <p className='text-lg text-gray-600 mb-6'>
              With cutting-edge equipment, expert trainers, and a community-driven approach,
              we empower our members to reach their full potential.
            </p>

            <div className='grid grid-cols-2 gap-6'>
              <div>
                <h3 className='text-2xl font-bold text-red-600'>1000+</h3>
                <p className='text-gray-600'>Active Members</p>
              </div>

              <div>
                <h3 className='text-2xl font-bold text-red-600'> 500+ </h3>
                <p className='text-gray-600'>Expert Trainers</p>
              </div>

              <div>
                <h3 className='text-2xl font-bold text-red-600'>10+</h3>
                <p className='text-gray-600'>Weekly Classes</p>
              </div>

              <div>
                <h3 className='text-2xl font-bold text-red-600'>3+</h3>
                <p className='text-gray-600'>Years Experience</p>
              </div>
            </div>

          </div>

          {/* Image Section */}
          <div className='order-1 lg:order-2'>
            <img
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e"
              alt="gym"
              className='rounded-xl shadow-lg'
            />

      </div>
          </div>
          <a href="#contact"
          className='inline-flex bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-medium my-8 transition duration-300'>Learn More</a>

        </div>
    </div>
  )
}

export default About
