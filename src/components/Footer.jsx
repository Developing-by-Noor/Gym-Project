import React, { useState } from "react";
import { Link } from "react-router-dom";

const ProfessionalFooter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setStatus("Please enter your email!");
      return;
    }
    setStatus("Subscribed successfully!");
    setEmail("");
    setTimeout(() => setStatus(""), 4000);
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Branding + Contact */}
          <div>
            <h1 className="text-2xl font-bold text-red-600">FitnessPro</h1>
            <p className="mt-2 text-gray-400">
              Your journey to fitness starts here
            </p>
            <div className="mt-4 text-gray-400">
              <p>📍 221B Baker Street, London, UK</p>
              <p>📞 +44 20 7946 0958</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-red-600 transition duration-300">Home</Link></li>
              <li><Link to="/#features" className="hover:text-red-600 transition duration-300">Features</Link></li>
              <li><Link to="/#about" className="hover:text-red-600 transition duration-300">About</Link></li>
              <li><Link to="/#classes" className="hover:text-red-600 transition duration-300">Classes</Link></li>
              <li><Link to="/#trainers" className="hover:text-red-600 transition duration-300">Trainers</Link></li>
              <li><Link to="/#testimonials" className="hover:text-red-600 transition duration-300">Testimonials</Link></li>
              <li><Link to="/#contact" className="hover:text-red-600 transition duration-300">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">Subscribe to Our Newsletter</h3>
            <p className="text-gray-400 mb-4">Get weekly updates, training tips, and offers directly to your inbox.</p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row sm:space-x-2 space-y-2 sm:space-y-0"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 rounded-l-full sm:rounded-l-full sm:rounded-r-none w-full sm:w-auto flex-1 focus:outline-none focus:ring-2 focus:ring-red-600 text-white bg-gray-800 placeholder-gray-400"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full sm:rounded-r-full sm:rounded-l-none transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
            {status && <p className="text-green-400 font-medium mt-2">{status}</p>}
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center space-x-6 mt-10">
          <a href="#" className="hover:text-red-600 transition duration-300">
            {/* Instagram */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zm8.75 2a.75.75 0 110 1.5.75.75 0 010-1.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/>
            </svg>
          </a>
          <a href="#" className="hover:text-red-600 transition duration-300">
            {/* Facebook */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
            </svg>
          </a>
          <a href="#" className="hover:text-red-600 transition duration-300">
            {/* Twitter */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
            </svg>
          </a>
        </div>

        {/* Divider + Copyright */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} FitnessPro. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default ProfessionalFooter;