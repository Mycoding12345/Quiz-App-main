import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaChevronDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const Contact = () => {


  const Navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  //======== Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  //========= Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    alert('Your Massage successfully!');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  };
  return (
    <>
      <div className="min-h-screen  bg-gradient-to-r from-pink-200 to-violet-300 flex items-center justify-center p-4 mt-12">
        <div className=" bg-white/40 rounded-xl shadow-xl p-8 w-full max-w-2xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>  <span className='text-rose-500'>C</span>ontact Form</h2>
          <p className="text-gray-500 mb-6 text-sm" style={{ fontFamily: 'Exo_2' }}>
            If you have and work from me or any types of queries related to my tutorial , you can send me message from here. it's my pleasure to help you.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative w-full">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Full Name"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md  text-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
                <FaUser className="absolute top-3.5 left-3 text-gray-400" />
              </div>

              <div className="relative w-full">
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 text-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
                <FaEnvelope className="absolute top-3.5 left-3 text-gray-400" />
              </div>
            </div>


            <div className="relative">
              <select name="subject" value={formData.subject} onChange={handleChange} className="w-full appearance-none  pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-600">
                <option value="">Choose Subject</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Support">Support</option>
                <option value="Feedback">Feedback</option>
              </select>
              <FaChevronDown className="absolute right-3 top-3.5 text-gray-400 pointer-events-none" />
            </div>


            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full h-32  px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-600"
            />


            <div className="flex justify-between mt-6">
              <button onClick={() => Navigate("/Home")}
                type="button"
                className="bg-gray-800 text-white px-6 py-2 rounded-md hover:bg-gray-700 transition md:px-4 md:py-2" style={{ fontFamily: 'Exo_2' }}
              >
                Back to Home
              </button>
              <button type="submit" style={{ fontFamily: 'Exo_2' }}
                className="bg-gradient-to-r from-purple-500 to-pink-400 px-6 py-2 rounded-md  text-white  hover:from-purple-600 hover:to-pink-500 transition"> Submit Now</button>

            </div>
          </form>
        </div>

      </div>

      <Footer />

    </>
  );
};

export default Contact;
