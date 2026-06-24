import React, { useState } from "react";

const Pricing = () => {

  const [selectedPlan, setSelectedPlan] = useState(null)

  const plans = [
    {
      name: "Basic",
      price: "$19",
      duration: "/month",
      features: [
        "Access to Gym",
        "1 Trainer Session",
        "Basic Equipment",
        "Locker Access"
      ],
      popular: false
    },
    {
      name: "Pro",
      price: "$39",
      duration: "/month",
      features: [
        "All Basic Features",
        "5 Trainer Sessions",
        "Group Classes",
        "Diet Plan"
      ],
      popular: true
    },
    {
      name: "Elite",
      price: "$59",
      duration: "/month",
      features: [
        "Unlimited Trainer",
        "All Classes Access",
        "Personal Diet Plan",
        "VIP Locker"
      ],
      popular: false
    }
  ]

  return (
    <div id="pricing" className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            Our <span className="text-red-600">Membership Plans</span>
          </h2>
          <p className="text-gray-500 mt-3">
            Choose the plan that fits your fitness goals
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (

            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg p-8 transition duration-300 hover:scale-105 hover:shadow-2xl ${plan.popular ? "border-2 border-red-600" : ""
                }`}
            >

              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-sm px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold text-center mb-4">
                {plan.name}
              </h3>

              <div className="text-center mb-6">
                <span className="text-4xl font-bold">
                  {plan.price}
                </span>
                <span className="text-gray-500">
                  {plan.duration}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-600">
                    ✓ {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedPlan(plan.name)}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Choose Plan
              </button>

            </div>
          ))}

        </div>

        {/* Selected Plan Section */}
        {selectedPlan && (
          <div className="mt-16 text-center bg-white shadow-lg rounded-xl p-10">
            <h3 className="text-2xl font-bold mb-3">
              You Selected: <span className="text-red-600">{selectedPlan}</span>
            </h3>

            <p className="text-gray-500 mb-5">
              Continue to registration to activate your membership.
            </p>

            <button className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800">
              Continue Registration
            </button>
          </div>
        )}

      </div>

    </div>
  );
};

export default Pricing;