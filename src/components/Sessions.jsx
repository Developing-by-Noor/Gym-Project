import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Sessions = () => {
  const location = useLocation();
  const { trainer } = location.state || {};

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-20 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Book a Training Session</h1>

      {trainer ? (
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full text-center">
          <img
            src={trainer.image}
            alt={trainer.name}
            className="w-48 h-48 object-cover rounded-full mx-auto mb-4"
          />
          <h2 className="text-2xl font-semibold mb-2">{trainer.name}</h2>
          <p className="text-red-600 font-medium mb-2">{trainer.role}</p>
          <p className="text-gray-700 mb-6">{trainer.bio}</p>

          <button className="bg-red-600 text-white font-bold py-2 px-6 rounded-full hover:bg-red-700 transition duration-300">
            Confirm Booking
          </button>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-gray-700 mb-4">No trainer selected. Please go back and select a trainer.</p>
          <Link to="/" className="text-red-600 font-medium hover:underline">Go Back</Link>
        </div>
      )}
    </div>
  );
};

export default Sessions;