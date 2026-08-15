import React from "react";
import { useNavigate } from "react-router-dom";


const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-pink-200 to-violet-300 ">
      <div className="flex-grow flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center text-white shadow-xl bg-gradient-to-r from-pink-300 to-violet-300  rounded-2xl p-6">


          <div className="flex justify-center mb-4">
            <img
              src="/logo1.png"
              alt="Quiz Logo"
              className="w-60 h-60 object-contain"
            />
          </div>

          <div className="text-center text-gray-800 font-semibold text-2xl mb-4">
            Let's Play!
          </div>

          <div className="h-[2px] bg-black/30 w-3/4 mx-auto" />

          <p className="text-sm text-gray-800 mt-4 mb-4">
            Test your knowledge with this app!
          </p>

          <button
            onClick={() => navigate("/Home")}
            className="bg-gradient-to-r from-purple-500 to-pink-400 px-6 py-2 rounded-full font-semibold text-white hover:from-purple-600 hover:to-pink-500 transition"
          >
            Get Started!
          </button>
        </div>
      </div>
    </div>

  );
};

export default Welcome;
