import { useEffect, useState } from 'react'

const Hero = () => {

  const [isVisible, setIsVisible] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const heroBackgrounds = [
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex(
        (prevIndex) => (prevIndex + 1) % heroBackgrounds.length
      );
    }, 7000);
    return () => clearInterval(interval);
  }, [heroBackgrounds.length]);

  return (
    <div id="home" className="relative h-screen overflow-hidden md:h-100vh">
      {/* Background Image Slider with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Modren graient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/40 z-10"></div>

        {/* Image Slider with Key Burns Effect */}
        {/* I will use Map Method */}
        {heroBackgrounds.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-2000
      ${index === currentBgIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-100"
              }
    `}
            style={{ backgroundImage: `url(${bg})` }}
          ></div>
        ))}
        {/* Subtitle Grid Overlay */}
        <div className="absolute inset-0 z-10 bg-grid-pattern opacity-10"></div>

        {/* Content */}
        <div className="relative z-20 flex items-center justify-center h-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className={`max-w-2xl transition-all duration-1000 transform`}>
                <h1 className="text-7xl font-bold text-white mb-8 leading-tight">
                  <span className='block'>Transform</span>
                  <span className='block'>
                    Your{""}
                    <span className='text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300'>Body</span>
                  </span>
                  <span className='block'>
                    Transfoam Your{""}
                    <span className='text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300'></span>
                  </span>
                </h1>

                <p className='text-lg md:text-xl text-gray-300 mb-10 max-w-xl'>
                  Join FITELITE and experience premium fitness with state-of-the-art facilities, expert trainers, and a supportive community committed to your success.
                </p>
                <div className='flex flex-col sm:flex-row gap-5'>
                  <a href="#classes" className='group relative overflow-hidden rounded-full bg-red-600 px-8 py-4 text-white font-medium text-lg inline-flex items-center justify-center transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-lg'>
                    <span className='relative z-10'>Explore Classes</span>
                    <div className='absolute inset-0 bg-gradient-to-r from-red-700 to-red-500 transform scale-x-0 group-hover:scale-100 transition-all duration-300 origin-left'></div>
                  </a>

                  <a href="#pricing" className='group relative overflow-hidden rounded-full border-2 border-white px-8 py-4 text-white font-medium text-lg inline-flex items-center justify-center transition-all duration-300 transform hover:translate-y-[-2px] hover:shadow-lg'>
                    <span className='relative z-10'>View Membership</span>
                    <div className='absolute inset-0 bg-gradient-to-r from-red-700 to-red-500 transform scale-x-0 group-hover:scale-100 transition-all duration-300 origin-left'></div>
                  </a>
                </div>
                <div className='mt-15 flex items-center space-x-8'>
                  <div className='flex -space-x-3'>
                    {/* map method */}

                    {[1, 2, 3, 4, 5].map((i) => (
                      <div className='w-10 h-10 rounded-full border-2 border-white overflow-hidden ring-2 ring-red-500/20 shadow-lg'>
                        <img src={`http://randomuser.me/api/portraits/${i % 2 === 0 ? "women" : "men"}/${i + 20}.jpg`}
                          alt=""
                          className='w-full h-full object-cover' />
                      </div>
                    ))}
                  </div>
                  <div className='text-white font-bold text-lg'>
                    1.000+ members
                  </div>
                  <div className='text-red-300 text-sm'>
                    Join our fitness community
                  </div>
                </div>
              </div>

              {/* animated */}
              <div className={`w-full max-w-md btransition-all duration-100 delay-500 transform ${
                isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-20 opacity-0"
              }`}>

                <div className='bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-xl relative overflow-hidden hidden lg:block'>
                  {/* decorate element */}
                  <div className='absolute top-0 right-0 w-40 h-40 bg-red-60/20 rounded-full blur-2xl transform translate-x-20 -translate-y-20'></div>
                  <div className='absolute bottom-0 eft-0 w-12 h-32 bg-red-400/20 rounded-full blur-2xl transform -translate-x-16 translate-y-16'></div>
                  {/* Content */}
                  <div className='relative z-10'>
                    <div className='flex items-center justify-between mb-8'>
                      <h3 className='text-2xl font-bold text-white'>
                        Why Choose Us?
                      </h3>
                      <div className='flex space-x-1'>
                        <span className='h-2 w-2 rounded-full bg-red-400'></span>
                        <span className='h-2 w-2 rounded-full bg-white/50'></span>
                        <span className='h-2 w-2 rounded-full bg-white/50'></span>
                      </div>
                    </div>

                    <div className='space-y-8'>
                      <div className='flex items-start gap-4'>
                        <div className='w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0'>
                          <svg
                            className='w-6 h-6 text-red-400'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentcolor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 
10-4.48 10-10S17.52 2 12 2zm-1 15l-4-4 
1.41-1.41L11 14.17l5.59-5.59L18 10l-7 7z'
                            />
                          </svg>

                        </div>

                        <div>
                          <h3 className='text-white font-semibold text-lg'>
                            Premium Equipment
                          </h3>
                          <p className='text-gray-300 text-sm mt-1'>
                            Access to the latest fitness technology and high-quality equipment
                          </p>
                        </div>
                      </div>

                      <div className='flex items-start gap-4'>
                        <div className='w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0'>
                          <svg
                            className='w-6 h-6 text-red-400'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentcolor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5zm0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z'
                            />
                          </svg>

                        </div>

                        <div>
                          <h3 className='text-white font-semibold text-lg'>
                            Expert Trainers
                          </h3>
                          <p className='text-gray-300 text-sm mt-1'>
                            Certified professionals to guide your fitness journey
                          </p>
                        </div>
                      </div>

                      <div className='flex items-start gap-4'>
                        <div className='w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0'>
                          <svg
                            className='w-6 h-6 text-red-400'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentcolor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M12 6v6l4 2M12 3a9 9 0 110 18 9 9 0 010-18z'
                            />
                          </svg>

                        </div>

                        <div>
                          <h3 className='text-white font-semibold text-lg'>
                            Flexible Hours
                          </h3>
                          <p className='text-gray-300 text-sm mt-1'>
                            Open 24/7 to fit your busy schedule
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className='mt-8 pt-6 border-t border-white/10'>
                      <a href="#features"
                        className='inline-flex items-center text-red-400 font-medium group'>
                        Discover all features
                        <svg
                          className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
