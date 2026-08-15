import React from 'react';
import {
    FaFacebookF,
    FaTwitter,
    FaDribbble,
    FaInstagram,
    FaLinkedinIn,
} from 'react-icons/fa';


const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-pink-200 to-violet-300 text-gray-800  px-6 pt-[50px]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 text-sm">

                <div>
                    <h2 className="text-3xl font-bold text-gray-700 mb-4">QUIZ_PLAY</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        A promising quiz app platform, ready to make a difference in your tech learning journey with fun, interactive challenges.
                    </p>
                    <div className="flex gap-4 text-xl text-purple-700">
                        <FaFacebookF className="hover:text-sky-600 cursor-pointer" />
                        <FaTwitter className="hover:text-gray-600 cursor-pointer" />
                        <FaInstagram className="hover:text-pink-600 cursor-pointer" />
                        <FaLinkedinIn className="hover:text-blue-800 cursor-pointer" />
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-12">
                    <div>
                        <h3 className="text-gray-900 font-bold text-lg mb-4">Company</h3>
                        <ul className="space-y-4 text-gray-700 text-sm">
                            <a href="/Dashboard"> <li className="hover:text-black cursor-pointer pb-2">My Account</li></a>
                            <a href="/Home"><li className="hover:text-black cursor-pointer pb-2">Services</li></a>
                            <a href="/DashBoardPage"> <li className="hover:text-black cursor-pointer pb-2">Team</li></a>
                            <a href="/AboutUs"> <li className="hover:text-black cursor-pointer pb-2">Blog</li></a>
                            <a href="/AdminSignup"> <li className="hover:text-black cursor-pointer pb-2">Admin</li></a>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-gray-900 font-bold text-lg mb-4">Contact</h3>
                        <ul className="space-y-2 text-gray-700 text-sm">
                            <li>2/45 Tower Street, New York, USA</li>
                            <li>0012 678 8899</li>
                            <li>contact@quizplay.com</li>
                            <li>www.quizplay.com</li>
                        </ul>
                    </div>
                </div>


                <div>
                    <h3 className="text-gray-900 font-bold text-lg mb-4">Newsletter</h3>
                    <p className="text-sm text-gray-700 mb-4">Subscribe for the latest updates and new quizzes!</p>
                    <div className="flex flex-row sm:flex-row items-center gap-3">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="px-4 py-2 w-full sm:w-auto flex-1 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        />
                        <button
                            className="px-5  py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-10 border-t border-gray-400 pt-6 text-center text-gray-700 text-sm pb-6">
                @ Copyright 2025 powered by <span className="text-pink-600 font-semibold">QuizPlay</span>
            </div>
        </footer>
    );
};

export default Footer;
