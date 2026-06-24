import React, { useState } from "react";

const JoinPage = ({ data }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [joined, setJoined] = useState(false);
  const [paying, setPaying] = useState(false);

  const handleNext = () => {
    if (formData.name && formData.email) setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setJoined(true);
      setStep(3);
    }, 1500);
  };

  const progressWidth = step === 1 ? "33%" : step === 2 ? "66%" : "100%";

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-50 to-gray-100 flex items-center justify-center py-20 px-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-lg w-full transform transition-all duration-500">
        
        {/* Step Indicator */}
        {!joined && (
          <div className="mb-4 text-center text-gray-600 font-medium">
            Step {step} of 3
          </div>
        )}

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6 overflow-hidden">
          <div
            className="h-2 bg-red-600 transition-all duration-500"
            style={{ width: progressWidth }}
          ></div>
        </div>

        {!joined && (
          <>
            {/* Step 1: Name + Email */}
            {step === 1 && (
              <div>
                <h1 className="text-3xl font-bold text-red-600 mb-6 text-center">
                  Join {data.plan}
                </h1>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
                <button
                  onClick={handleNext}
                  className="mt-6 w-full bg-red-600 text-white font-bold py-3 rounded-full shadow-lg hover:bg-red-700 transform hover:scale-105 transition-all duration-300"
                >
                  Next
                </button>
              </div>
            )}

            {/* Step 2: Confirm Plan */}
            {step === 2 && (
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Confirm Your Plan</h2>
                <p className="text-gray-700 mb-2">Plan: {data.plan}</p>
                <p className="text-gray-700 mb-6">Price: {data.price}</p>
                <ul className="text-left mb-6 space-y-2">
                  {data.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="w-3 h-3 bg-red-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between gap-4">
                  <button
                    onClick={handleBack}
                    className="flex-1 bg-gray-300 text-gray-700 font-bold py-3 rounded-full shadow hover:bg-gray-400 transform hover:scale-105 transition-all duration-300"
                  >
                    Back
                  </button>

                  <button
                    onClick={handlePay}
                    disabled={paying}
                    className={`flex-1 ${
                      paying ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
                    } text-white font-bold py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300`}
                  >
                    {paying ? "Processing Payment..." : "Pay Now"}
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Step 3: Success Message */}
        {joined && (
          <div className="text-center py-10 animate-fadeIn">
            <h2 className="text-3xl font-bold text-green-600 mb-4">
              Payment Successful!
            </h2>
            <p className="text-gray-700 mb-2">
              Thank you {formData.name}, you have successfully joined the {data.plan} plan.
            </p>
            <p className="text-gray-500">Confirmation sent to {formData.email}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JoinPage;