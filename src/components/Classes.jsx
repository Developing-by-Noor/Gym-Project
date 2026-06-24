import React, { useState } from 'react'
import { Link } from "react-router-dom";
const Classes = () => {
    const classCategories = [
        "All",
        "Cardio",
        "Strength",
        "Flexibility",
        "Mind & Body",
    ];

    const [activeCategory, setActiveCategory] = useState("All")
    const classList = [
        {
            name: "HIIT Challenge",
            category: "Cardio",
            image: "https://images.unsplash.com/photo-1517130038641-a774d04afb3c",
            duration: "45 min",
            instructor: "Alex Johnson",
            time: "Mon, Wed, Fri - 7:00 AM",
        },
        {
            name: "Power Lifting",
            category: "Strength",
            image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5",
            duration: "60 min",
            instructor: "Mike Carter",
            time: "Tue, Thu - 6:00 PM",
        },
        {
            name: "Morning Yoga",
            category: "Flexibility",
            image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
            duration: "40 min",
            instructor: "Sophia Lee",
            time: "Mon, Wed - 8:00 AM",
        },
        {
            name: "Meditation Flow",
            category: "Mind & Body",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
            duration: "30 min",
            instructor: "Emma Wilson",
            time: "Sat - 9:00 AM",
        },
        {
            name: "Fat Burn Cardio",
            category: "Cardio",
            image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
            duration: "50 min",
            instructor: "David Brown",
            time: "Tue, Thu - 7:30 AM",
        },
        {
            name: "Muscle Builder",
            category: "Strength",
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
            duration: "60 min",
            instructor: "Chris Evans",
            time: "Mon, Fri - 6:30 PM",
        },
        {
            name: "Evening Stretch",
            category: "Flexibility",
            image: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
            duration: "35 min",
            instructor: "Olivia Taylor",
            time: "Wed, Sat - 7:00 PM",
        },
        {
            name: "Core Crusher",
            category: "Strength",
            image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
            duration: "45 min",
            instructor: "Ryan Cooper",
            time: "Tue, Fri - 5:30 PM",
        },
        {
            name: "Zumba Dance",
            category: "Cardio",
            image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c",
            duration: "50 min",
            instructor: "Isabella Martinez",
            time: "Mon, Thu - 6:00 PM",
        },
    ];

    const filteredClasses = activeCategory === "All"
        ? classList
        : classList.filter((cls) => cls.category ===
            activeCategory);

    return (
        <div id='classes' className='py-20 bg-white'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='text-center mb-16'>
                    <h2 className='text-3xl font-bold md:text-4xl text-gray-900 mb-4'>Our Classes</h2>
                    <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
                        Discover a wide range of fitness classes designed to meet your needs and goals.
                    </p>
                </div>

                <div className='flex flex-wrap justify-center gap-4 mb-12'>
                    {/* i will use logic  */}
                    {classCategories.map((category, index) => {
                        return (
                            <button className={`px-6 py-2 rounded-full transition duration-300 ${activeCategory === category
                                    ? "bg-red-600 text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>

                        );
                    }
                    )}
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {/* I will use logic  */}
                    {filteredClasses.map((cls, index) => {
                        return (
                            <div className='bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition duration-300'>
                                <div className='h-56 overflow-hidden'>
                                    <img src={cls.image}
                                        alt={cls.name}
                                        className='w-full h-full object-cover transition duration-500 hover:scale-110' />
                                </div>
                                <div className='p-6'>
                                    <div className='flex justify-between items-center mb-2'>
                                        <span className='text-sm font-medium text-red-600 bg-red-100 px-3 py-1 rounded-full '>
                                            {cls.category}
                                        </span>
                                        <span className='text-sm text-gray-600'>
                                            {cls.duration}
                                        </span>
                                    </div>
                                    <h3 className='text-xl font-semibold mb-2 text-gray-800'>
                                        {cls.name}
                                    </h3>
                                    <p className='text-gray-600 mb-4'>Instructor</p>
                                    <div className='flex items-center text-gray-500 text-sm'>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4 mr-1"
                                            fill="none"
                                            viewbox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokelinecap="round"
                                                strokelinejoin="round"
                                                strokewidth={2}
                                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                        {cls.time}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <Link
                    to="/schedule"
                    className='inline-block border-2 border-red-600 text-red-600  hover:bg-red-600 hover:text-white px-6 py-3 rounded-md font-medium transition duration-300 my-7'
                >
                    View full Schedule
                </Link>

            </div>
        </div>
    )
}

export default Classes
