import React from "react";
import { Link } from "react-router-dom";

const FullSchedule = () => {
  const schedule = [
    { day: "Monday", time: "7:00 AM", class: "HIIT Challenge", trainer: "Alex Johnson" },
    { day: "Monday", time: "6:30 PM", class: "Muscle Builder", trainer: "Chris Evans" },

    { day: "Tuesday", time: "7:30 AM", class: "Fat Burn Cardio", trainer: "David Brown" },
    { day: "Tuesday", time: "6:00 PM", class: "Power Lifting", trainer: "Mike Carter" },

    { day: "Wednesday", time: "7:00 AM", class: "HIIT Challenge", trainer: "Alex Johnson" },
    { day: "Wednesday", time: "7:00 PM", class: "Evening Stretch", trainer: "Olivia Taylor" },

    { day: "Thursday", time: "7:30 AM", class: "Fat Burn Cardio", trainer: "David Brown" },
    { day: "Thursday", time: "6:00 PM", class: "Zumba Dance", trainer: "Isabella Martinez" },

    { day: "Friday", time: "7:00 AM", class: "HIIT Challenge", trainer: "Alex Johnson" },
    { day: "Friday", time: "5:30 PM", class: "Core Crusher", trainer: "Ryan Cooper" },

    { day: "Saturday", time: "9:00 AM", class: "Meditation Flow", trainer: "Emma Wilson" },
    { day: "Saturday", time: "7:00 PM", class: "Evening Stretch", trainer: "Olivia Taylor" },
  ];

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Weekly Class Schedule
          </h1>
          <p className="text-gray-600">
            Check out our weekly fitness classes and choose your perfect workout session.
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
          <table className="w-full text-left">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="p-4">Day</th>
                <th className="p-4">Time</th>
                <th className="p-4">Class</th>
                <th className="p-4">Trainer</th>
              </tr>
            </thead>

            <tbody>
              {schedule.map((item, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium">{item.day}</td>
                  <td className="p-4">{item.time}</td>
                  <td className="p-4 text-red-600 font-semibold">
                    {item.class}
                  </td>
                  <td className="p-4">{item.trainer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Back Button */}
        <div className="text-center mt-12">
          <Link
            to="/"
            className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-md hover:bg-red-600 hover:text-white transition"
          >
            Back to Classes
          </Link>
        </div>

      </div>
    </div>
  );
};

export default FullSchedule;