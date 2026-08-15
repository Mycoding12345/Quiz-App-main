import React from 'react';
import Navbar from './Navbar';
import { FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const AboutUs = () => {
  const Navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-200 to-violet-300 text-white font-sans p-4">

      <div className="bg-gradient-to-r from-pink-200 to-violet-300 rounded-xl p-10 max-w-5xl w-full shadow-2xl mx-auto flex flex-col gap-6 mt-[240px]">


        <div className="flex flex-col md:flex-row items-center gap-4">
          {/*======== Left Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="https://media.proprofs.com/images/QM/user_images/2503852/-Fact-or-Myth-.webp"
              alt="About Us"
              className="rounded-2xl w-[300px] md:w-[400px] h-[300px] md:h-[400px] object-cover cursor-pointer  drop-shadow-[0_30px_30px_rgba(0,0,0,0.25)] mt-[-110px] scale-100 hover:scale-90 transition duration-300"
            />
          </div>

          {/*========= Right Content */}
          <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-700 tracking-wide" style={{ fontFamily: 'Exo_2' }}>
              Your Lovely
            </h1>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-700 tracking-wide" style={{ fontFamily: 'Exo_2' }}>
              Learning Quiz
            </h1>
            <p className="text-sm md:text-base leading-relaxed text-gray-600 text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente magni laboriosam sequi ipsa beatae similique omnis eos architecto laborum quae quod, libero tempora labore tempore inventore?
            </p>
            <button onClick={() => Navigate("/Dashboard")}
              className="bg-gradient-to-r from-purple-400 to-pink-400 text-white  font-semibold px-6 py-3 rounded-md hover:from-purple-500 hover:to-pink-300  transition duration-300">
              Play Quiz →
            </button>
          </div>
        </div>

        {/*========= Highlights Section */}
        <div className="flex flex-col sm:flex-row gap-12 justify-center items-center w-full bg-white bg-opacity-30 rounded-xl p-6">
          <div className="text-center">
            <p className="font-bold text-lg text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>🔤 HTML & CSS</p>
            <p className="text-sm text-gray-600">Learn structure and styling basics (ui)</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-lg text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>🧠 JavaScript Logic</p>
            <p className="text-sm text-gray-600">Build dynamic behavior with JS</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-lg text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>⚛️ React Framework</p>
            <p className="text-sm text-gray-600">Create modern React</p>
          </div>
        </div>
      </div>
      <div className='pt-[150px]'>
        <Footer />
      </div>
    </div>
  );
};

export default AboutUs;
