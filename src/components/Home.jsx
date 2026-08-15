import React, { useEffect, useState } from 'react';
import bgimg from '../../public/logo1.png';
import { MdOutlineQuiz, MdQuiz } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { FaArrowUp } from 'react-icons/fa';
import Footer from './Footer';
import Navbar from './Navbar';
import html from "../../public/html.png"
import css from "../../public/css.png"
import js from "../../public/js.png"
import react from "../../public/react.png"
import men1 from "../../public/32.jpg"
import men2 from "../../public/31.jpeg"
import men3 from "../../public/33.jpeg"
import men4 from "../../public/34.jpeg"

const Home = () => {
    const [showScroll, setShowScroll] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScroll(window.scrollY > 300);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const quizzes = [

        {
            id: 1,
            title: 'Html Quiz',
            description: 'Test your knowledge on Html & Html5 .',
            tag: 'Easy',
            image: html
        },
        {
            id: 2,
            title: 'Css Quiz',
            description: 'Test Your Ui Knowledge & Design ing Skills',
            tag: 'Medium',
            image: css
        },
        {
            id: 3,
            title: 'Java-Script Quiz ',
            description: 'Test your knowledge on  Java-Script in build your logic .',
            tag: 'Hard',
            image: js
        },

        {
            id: 4,
            title: 'React Quiz',
            description: 'Challenge your brain with tricky React Logics & Framework.',
            tag: 'Hard',
            image: react
        },

    ];
    const Navigate = useNavigate()


    return (
        <div className="min-h-screen bg-gradient-to-r from-pink-200 to-violet-300 text-white font-sans">
            <Navbar />

            <div className="absolute inset-0 z-0 pointer-events-none">
                {[...Array(10)].map((_, i) => (
                    <MdOutlineQuiz
                        key={i}
                        className="text-white/20 text-[80px] md:text-[100px] absolute"
                        style={{
                            top: `${Math.random() * 90}%`,
                            left: `${Math.random() * 90}%`,
                            transform: `rotate(${Math.random() * 360}deg)`,
                        }}
                    />
                ))}
            </div>

            {/*========= Main layout =========*/}
            <div className="relative z-10 flex flex-col-reverse md:flex-row items-center px-4 md:px-10 pt-16 pb-10 md:py-24">

                {/*======= Left Content ========*/}
                <div className="w-full md:w-1/2 py-10 md:py-20 pl-[80px] mt-[120px]">
                    <h1 className="text-2xl sm:text-4xl md:text-7xl font-semibold leading-snug mb-2 text-gray-800" style={{ fontFamily: 'Exo_2' }}>
                        Play In The
                    </h1>
                    <h1 className="text-2xl sm:text-4xl md:text-7xl font-semibold leading-snug mb-2 text-gray-800" style={{ fontFamily: 'Exo_2' }}>
                        Competition
                    </h1>
                    <h1 className="text-2xl sm:text-4xl md:text-7xl font-semibold leading-snug mb-8 text-gray-800" style={{ fontFamily: 'Exo_2' }}>
                        Right Now
                    </h1>
                    <p className="text-base sm:text-lg mb-8 text-stone-700 leading-relaxed">
                        Let’s enjoy, play and learn in a great <br /> and priceless place and earn awards.
                    </p>
                    <button onClick={() => Navigate("/Dashboard")}
                        className="bg-gradient-to-r from-purple-400 to-pink-400 text-white font-semibold px-6 py-3 rounded-md transition duration-300">
                        Play Quiz →
                    </button>
                </div>

                {/*======= Right Image ==========*/}
                <div className="w-full md:w-1/2 flex justify-center items-center py-6 mt-[120px]">
                    <img
                        src={bgimg}
                        alt="Quiz Hero"
                        className="w-full max-w-[600px] sm:max-w-[400px] md:max-w-[500px]  h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.50)]"
                    />
                </div>
            </div>


            {/* ---- section - 2--------- */}
            {/* Header Section */}
            <div className="relative z-10 flex flex-col items-center text-center px-6 pb-[32px]">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-800" style={{ fontFamily: 'Exo_2' }}>
                    Boost Your Knowledge
                </h1>
                <p className="mt-4 text-lg text-stone-700 max-w-xl">
                    Choose your quiz topic and test yourself. Earn badges, rank up, and learn in a fun way!
                </p>

            </div>

            {/* Trending Quiz Cards Section */}

            <div className="pl-6 pr-8">
                <div className="relative z-10 px-6 md:px-12 pb-20 ">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-[40px] text-center flex justify-center items-center gap-2 p-2">
                        <MdOutlineQuiz className="text-gray-700 mt-1 " size={28} />
                        Trending Quizzes
                    </h2>

                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-4">
                        {quizzes.map((x) => (
                            <div key={x.id} className="bg-white/30 backdrop-blur-md rounded-xl shadow-lg p-5 text-gray-800 hover:shadow-xl transition">
                                <img
                                    src={x.image}
                                    alt="img"
                                    className="w-[250px] h-[250px] scale-50 hover:scale-75 object-cover overflow-hidden mx-auto cursor-pointer"
                                />
                                <h3 className="text-2xl font-semibold mb-2 text-center pt-1">{x.title}</h3>
                                <p className="text-sm mb-4 text-center">{x.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="bg-gray-800 text-white px-3 py-1 text-xs rounded-full ml-4" >
                                        {x.tag}
                                    </span>
                                    <button
                                        onClick={() => Navigate("/Dashboard")}
                                        className="text-sm font-medium text-purple-600 hover:underline mr-4"
                                    >
                                        Start →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* -- section 3 ------- */}

            <div className="relative z-10 bg-white/20 backdrop-blur-lg py-16 px-6 md:px-16">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10" style={{ fontFamily: 'Exo_2' }}>
                    Why Choose Our Quiz App?
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-gray-800">

                    <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                        <h3 className="text-xl font-semibold mb-3">📚 Learn While Playing</h3>
                        <p className="text-sm text-gray-700">Enjoy fun and interactive quizzes that teach while you play.</p>
                    </div>


                    <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                        <h3 className="text-xl font-semibold mb-3">🏆  Rank Up</h3>
                        <p className="text-sm text-gray-700">Gain achievements and rise in the leaderboard with every quiz.</p>
                    </div>


                    <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                        <h3 className="text-xl font-semibold mb-3">📈 Track Your Progress</h3>
                        <p className="text-sm text-gray-700">Monitor scores, review past quizzes, and improve steadily.</p>
                    </div>


                    <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                        <h3 className="text-xl font-semibold mb-3">🎯 Multiple Topics</h3>
                        <p className="text-sm text-gray-700">From HTML to React – choose your favorite topic and start playing.</p>
                    </div>


                    <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                        <h3 className="text-xl font-semibold mb-3">📱 Fully Responsive</h3>
                        <p className="text-sm text-gray-700">Use the app easily on mobile, tablet, or desktop with seamless UI.</p>
                    </div>


                    <div className="bg-white/70 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
                        <h3 className="text-xl font-semibold mb-3">🔐 Safe & Secure</h3>
                        <p className="text-sm text-gray-700">Your quiz data is stored locally and securely for privacy.</p>
                    </div>
                </div>
            </div>

            {/* ----- section 4 ----- */}

            <div className="relative z-10   backdrop-blur-md py-16 px-6 md:px-16">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10" style={{ fontFamily: 'Exo_2' }}>
                    Choose Your Quiz Type
                </h2>

                <div className="w-full">
                    <div className="bg-white/30 shadow-md p-6 rounded-xl text-center w-full">
                        <p className="text-sm text-gray-600 mb-4 font-semibold">Quiz Categories</p>
                        <div className="flex flex-wrap gap-6 justify-center space-between">
                            <button
                                onClick={() => Navigate("/Quiz")}
                                className="px-8 py-2 rounded-md text-sm font-semibold bg-violet-300 text-blue-800 hover:bg-violet-400 transition"
                            >
                                All
                            </button>
                            <button
                                onClick={() => Navigate("/HtmlQuiz")}
                                className="px-4 py-2 rounded-md text-sm font-semibold bg-yellow-100 text-red-800 hover:bg-yellow-300 transition"
                            >
                                HTML
                            </button>
                            <button
                                onClick={() => Navigate("/CssQuiz")}
                                className="px-4 py-2 rounded-md text-sm font-semibold bg-green-100 text-blue-800 hover:bg-green-300 transition"
                            >
                                CSS
                            </button>
                            <button
                                onClick={() => Navigate("/JsQuiz")}
                                className="px-4 py-2 rounded-md text-sm font-semibold bg-blue-100 text-yellow-800 hover:bg-blue-300 transition"
                            >
                                JavaScript
                            </button>
                            <button
                                onClick={() => Navigate("/ReactQuiz")}
                                className="px-4 py-2 rounded-md text-sm font-semibold bg-pink-200 text-yellow-800 hover:bg-pink-300 transition"
                            >
                                React-js
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ----- section 5 ---- */}
            {/* team */}

            {/* ----- section 5: Our Team ----- */}
            <div className="relative z-10 py-16 px-6 md:px-16 bg-white/20 backdrop-blur-lg">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10" style={{ fontFamily: 'Exo_2' }}>
                    Meet Our Top Quiz Champions
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  pt-10">


                    <img
                        src={men1}
                        alt="img"
                        className="w-[230px] h-[230px]  mx-auto object-cover mb-4 rounded-full overflow-hidden cursor-pointer"
                    />
                    <img
                        src={men2}
                        alt="img"
                        className="w-[230px] h-[230px]  mx-auto object-cover mb-4 rounded-full overflow-hidden cursor-pointer"
                    />
                    <img
                        src={men3}
                        alt="img"
                        className="w-[230px] h-[230px]  mx-auto object-cover mb-4 rounded-full overflow-hidden cursor-pointer "
                    />
                    <img
                        src={men4}
                        alt="img"
                        className="w-[230px] h-[230px]  mx-auto object-cover mb-4 rounded-full overflow-hidden cursor-pointer"
                    />

                </div>
            </div>

            {/* ---- scroll button ---- */}
            {showScroll && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-purple-500 hover:bg-purple-600 text-white shadow-lg transition duration-300"
                >
                    <FaArrowUp size={20} />
                </button>
            )}
            <Footer />

        </div>
    );
};

export default Home;
