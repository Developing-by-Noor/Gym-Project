import { useLocation, useNavigate } from "react-router-dom";

const JoinPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Default plan agar Hero se direct aaya
  const data = location.state || {
    plan: "Premium Membership",
    price: "$49.99/month",
    features: ["Unlimited Classes", "Personal Trainer", "Nutrition Plan"]
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-10">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Join {data.plan}</h1>
        <p className="text-gray-700 mb-3">Price: {data.price}</p>
        <ul className="mb-5">
          {data.features.map((f,i)=>(<li key={i} className="text-gray-600">✓ {f}</li>))}
        </ul>
        <button className="w-full bg-green-500 py-3 rounded-full text-white font-bold hover:bg-green-600">
          Continue Registration
        </button>
      </div>
    </div>
  )
}

export default JoinPage;