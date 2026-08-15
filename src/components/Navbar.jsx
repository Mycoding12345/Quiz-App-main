import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const location = useLocation();
    const toggleMenu = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);

        //========= Check login state on mount
        const user = JSON.parse(localStorage.getItem('signupData'));
        if (user) {
            setIsLoggedIn(true);
        }
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    const handleLogout = () => {
        localStorage.removeItem("signupData");
        localStorage.removeItem("quizResult");
        localStorage.removeItem("quizCorrect");
        setIsLoggedIn(false);
        navigate('/');
    };

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('signupData'));
        setIsLoggedIn(!!user);
    }, [location]);

    return (
        <header className={`fixed top-0 left-0 p-2 w-full z-50 transition-all duration-300 
            ${scrolled
                ? ' bg-gradient-to-r from-pink-200 to-violet-300 backdrop-blur-lg shadow-lg'
                : ' bg-gradient-to-r from-pink-200 to-violet-300'} 
            text-white`}>

            <div className="flex justify-between items-center px-4 md:px-14 py-4 ">

                <div className="text-3xl font-bold text-black tracking-wide flex gap-2 ">
                    <span className="text-rose-500 ">QUIZ</span>PLAY
                </div>
                {/* ======= navigate routes */}
                <nav className="hidden md:flex space-x-10 text-md font-medium text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    <NavLink to="/Home" className="hover:text-rose-500">
                        <div className="flex items-center gap-1 cursor-pointer hover:text-rose-500 transition-all">
                            Home
                        </div>
                    </NavLink>
                    <NavLink to="/AboutUs">
                        <div className="flex items-center gap-1 cursor-pointer hover:text-rose-500 transition-all">
                            About us
                        </div>
                    </NavLink>

                    <NavLink to="/DashBoardPage">
                        <div className="flex items-center gap-1 cursor-pointer hover:text-rose-500 transition-all">
                            DashBoard
                        </div>
                    </NavLink>
                    {isLoggedIn && (
                        <NavLink to="/DashBoard">
                            <div className="flex items-center gap-1 cursor-pointer hover:text-rose-500 transition-all">
                                Profile
                            </div>
                        </NavLink>
                    )}
                    <NavLink to="/Contact">
                        <div className="flex items-center gap-1 cursor-pointer hover:text-rose-500 transition-all">
                            Contacts
                        </div>
                    </NavLink>
                </nav>

                <div className="md:hidden">
                    <button onClick={toggleMenu}>
                        {isOpen ? <HiX size={28} className="text-black" /> : <HiMenu size={28} className="text-black" />}
                    </button>
                </div>
                <div className="hidden md:flex items-center gap-3 mr-[20px]">
                    {!isLoggedIn ? (
                        <>

                            {/*=========  Home page Buttons  */}
                            {location.pathname === "/" && (
                                <>
                                    <button
                                        onClick={() => navigate("/Signup")}
                                        className="bg-gradient-to-r from-purple-500 to-pink-400 px-6 py-2 rounded-full text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                    >
                                        Sign Up
                                    </button>

                                </>
                            )}
                            {/*================  DashBoardPage Buttons */}
                            {location.pathname === "/DashBoardPage" && (
                                <>
                                    <button
                                        onClick={() => navigate("/Signup")}
                                        className="bg-gradient-to-r from-purple-500 to-pink-400 px-6 py-2 rounded-full text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                    >
                                        Sign Up
                                    </button>
                                </>
                            )}
                            {/*============ Signup page buttons */}
                            {location.pathname === "/Signup" && (
                                <>
                                    <button
                                        onClick={() => {
                                            const isUserSignedUp = localStorage.getItem("signupData");
                                            if (isUserSignedUp) {
                                                navigate("/Login");
                                            } else {
                                                alert("Error: User is not signed up.");
                                            }
                                        }}
                                        className="bg-gradient-to-r from-purple-500 to-pink-400 px-6 py-2 rounded-full text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                    >
                                        Login →
                                    </button>
                                </>
                            )}

                            {/*============ Login page buttons */}
                            {location.pathname === "/Login" && (
                                <>
                                    <button
                                        onClick={() => navigate("/Login")}
                                        className="bg-gradient-to-r from-purple-500 to-pink-400 px-6 py-2 rounded-full hidden text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                    >
                                        Sign Up
                                    </button>
                                </>
                            )}
                        </>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="bg-gradient-to-r from-violet-400 to-violet-600 px-6 py-2 rounded-full  text-white font-semibold transition"
                        >
                            Logout →
                        </button>
                    )}
                </div>

            </div>
            {isOpen && (
                <div className="md:hidden bg-gradient-to-r from-pink-200 to-violet-300 px-6 pb-4 text-black space-y-3 pt-2">
                    <NavLink to="/Home" className="block hover:text-rose-500" onClick={toggleMenu}>Home</NavLink>
                    <NavLink to="/AboutUs" className="block hover:text-rose-500" onClick={toggleMenu}>About us</NavLink>
                    <NavLink to="/DashBoardPage" className="block hover:text-rose-500" onClick={toggleMenu}>DashBoard</NavLink>
                    <NavLink to="/DashBoard" className="block hover:text-rose-500" onClick={toggleMenu}>Profile</NavLink>
                    <NavLink to="/Contact" className="block hover:text-rose-500" onClick={toggleMenu}>Contact</NavLink>

                    <div className="pt-4 flex flex-col gap-2">
                        <div className="pt-4 flex flex-col gap-2">
                            {!isLoggedIn ? (
                                <>
                                    {location.pathname === "/" && (
                                        <>
                                            <button
                                                onClick={() => {
                                                    toggleMenu();
                                                    navigate("/Signup");
                                                }}
                                                className="bg-gradient-to-r from-purple-500 to-pink-400 px-5 py-2 rounded-full text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                            >
                                                Sign Up
                                            </button>
                                        </>
                                    )}

                                    {location.pathname === "/DashBoardPage" && (
                                        <>
                                            <button
                                                onClick={() => {
                                                    toggleMenu();
                                                    navigate("/Signup");
                                                }}
                                                className="bg-gradient-to-r from-purple-500 to-pink-400 px-5 py-2 rounded-full text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                            >
                                                Sign Up
                                            </button>
                                        </>
                                    )}

                                    {location.pathname === "/Signup" && (
                                        <>
                                            <button
                                                onClick={() => {
                                                    toggleMenu();
                                                    const isUserSignedUp = localStorage.getItem("signupData");
                                                    if (isUserSignedUp) {
                                                        navigate("/Login");
                                                    } else {
                                                        console.log("Error: User is not signed up.");
                                                    }
                                                }}
                                                className="bg-gradient-to-r from-purple-500 to-pink-400 px-5 py-2 rounded-full text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                            >
                                                Login →
                                            </button>
                                        </>
                                    )}

                                    {location.pathname === "/Login" && (
                                        <>
                                            <button
                                                onClick={() => {
                                                    toggleMenu();
                                                    navigate("/Signup");
                                                }}
                                                className="bg-gradient-to-r from-purple-500 to-pink-400 px-5 py-2 rounded-full hidden text-white font-semibold hover:from-purple-600 hover:to-pink-500 transition"
                                            >
                                                Sign Up
                                            </button>
                                        </>
                                    )}
                                </>
                            ) : (
                                <button
                                    onClick={() => {
                                        toggleMenu();
                                        handleLogout();
                                    }}
                                    className="bg-gradient-to-r from-violet-400 to-violet-600 px-6 py-2 rounded-full text-white font-semibold  transition"
                                >
                                    Logout
                                </button>
                            )}
                        </div>

                    </div>
                </div>
            )}


        </header>
    );
};

export default Navbar;
