import React, { useEffect, useState } from "react";
import { AiOutlineLogout } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
// import popup from "../../public/popup.gif"
const Dashboard = () => {
    // ---- userdata is save on data of localstorage
    const [userData, setUserData] = useState({});
    //----  quizResult is save on data of localstorage - quiz page
    const [quizResult, setQuizResult] = useState({});
    //---- 100% popup

    const [showPopup, setShowPopup] = useState(false);
    // --- userList
    const [userList, setUserList] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        //---- user data get to signup page
        const savedData = JSON.parse(localStorage.getItem("signupData")) || {};
        const list = JSON.parse(localStorage.getItem("userList")) || [];

        //--- quiz result (marks) get to = quiz page
        const quizResult = JSON.parse(localStorage.getItem("quizResult")) || {
            total: 0,
            correct: 0,
            rank: "0%",
        };

        //------- Update the current user's quiz result  in the userList
        const updatedList = list.map((user) => {
            if (user.email === savedData.email) {
                return {
                    ...user,
                    quizResult: quizResult,
                };
            }
            return user;
        });
        localStorage.setItem("userList", JSON.stringify(updatedList));


        setUserData(savedData);
        setUserList(updatedList);
        setQuizResult(quizResult);


        // setQuizResult(quizResult || {});
        setQuizResult(quizResult);
        if (quizResult.rank === "100%") {
            setShowPopup(true);
        }

    }, []);

    const handleLogout = () => {
        localStorage.removeItem("signupData");
        localStorage.removeItem("quizResult");
        localStorage.removeItem("quizCorrect");
        navigate("/");
    };

    return (
        <>
            {/*------ Header------- */}
            <div className="w-full bg-gradient-to-r from-pink-200 to-violet-300 min-h-[180px] flex flex-col items-center justify-end pb-16 relative mt-[80px]">

                <h2 className="absolute top-6 text-black text-2xl sm:text-3xl font-bold ">Profile</h2>
                <div className="absolute top-[110px] w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-full shadow-xl">
                    <img
                        src={userData.image}
                        alt="img"
                        className="w-full h-full object-cover rounded-full"
                    />
                </div>
                <button
                    onClick={handleLogout}
                    className="absolute top-6 hidden right-10 px-2 py-2 text-xl bg-gray-200 text-black rounded-full transition hover:bg-red-400 font-bold"
                >
                    <AiOutlineLogout />
                </button>
            </div>

            {/*--------- Content ---------*/}
            <div className="mt-20 px-4 sm:px-6 flex flex-col items-center text-center w-full">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">{userData.fullName}</h3>
                <p className="text-sm text-gray-600">{userData.email}</p>

                <div className="mt-6 w-full max-w-6xl flex flex-col lg:flex-row gap-8 justify-center items-start">

                    {/* === Left: Quiz Summary === */}
                    <div className=" w-full lg:w-1/2 bg-white border shadow-lg rounded-2xl p-6 mt-10 mb-10">
                        <h3 className="text-lg sm:text-xl font-bold text-center text-gray-700 mb-4">Your Quiz Summary</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-pink-100 shadow p-4 rounded-lg">
                                <p className="text-sm text-gray-500">Total Questions</p>
                                <p className="text-lg font-bold">{quizResult.total}</p>
                            </div>
                            <div className="bg-sky-100 shadow p-4 rounded-lg">
                                <p className="text-sm text-gray-500">Correct Answers</p>
                                <p className="text-lg font-bold">{quizResult.correct}</p>
                            </div>
                            <div className="bg-purple-100 shadow p-4 rounded-lg col-span-2 sm:col-span-1">
                                <p className="text-sm text-gray-500 mb-2">Quiz Type</p>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    <button onClick={() => navigate("/Quiz")} className="px-3 py-1 rounded-full text-sm font-semibold bg-violet-300 text-blue-800 hover:bg-violet-400">All</button>
                                    <button onClick={() => navigate("/HtmlQuiz")} className="px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-red-800 hover:bg-yellow-300">HTML</button>
                                    <button onClick={() => navigate("/CssQuiz")} className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-blue-800 hover:bg-green-300">CSS</button>
                                    <button onClick={() => navigate("/JsQuiz")} className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-yellow-800 hover:bg-blue-300">JavaScript</button>
                                    <button onClick={() => navigate("/ReactQuiz")} className="px-3 py-1 rounded-full text-sm font-semibold bg-pink-200 text-yellow-800 hover:bg-pink-300">React-js</button>
                                </div>
                            </div>
                            <div className="bg-green-100 shadow p-4 rounded-lg col-span-2 sm:col-span-1">
                                <p className="text-sm text-gray-500">Rank (%)</p>
                                <p className="text-lg font-bold">{quizResult.rank}</p>
                                {quizResult.correct > 0 && (
                                    <p className="text-lg text-gray-600 font-bold">Congratulations !!🎉</p>
                                )}
                            </div>
                        </div>

                        {/*--------- Reset Button */}
                        <div className="text-center mt-4">
                            <button
                                onClick={() => {
                                    localStorage.removeItem("quizResult");
                                    localStorage.removeItem("quizCorrect");
                                    setQuizResult({ total: 0, correct: 0, rank: "0%" });
                                }}
                                className="bg-gradient-to-r from-violet-400 to-violet-600 text-white px-4 py-2 rounded shadow hover:opacity-90 transition"
                            >
                                Play Again
                            </button>
                        </div>
                    </div>

                    {/*------- User List --------*/}
                    <div className="w-full lg:w-1/2 bg-white border shadow-xl rounded-2xl p-6 pt-4 max-h-[370px] overflow-hidden mt-10">
                        {/* Title - Sticky */}
                        <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-8 text-center sticky top-0 bg-white z-10">
                            Users List
                        </h2>


                        <div className="flex text-sm font-semibold text-gray-600 border-b pb-4 mb-6 sticky top-[42px] bg-white z-10">
                            <div className="w-12">ID</div>
                            <div className="w-12">Img</div>
                            <div className="flex-1">Full Name</div>
                            <div className="w-20 text-center">Rank</div>
                        </div>


                        <div className="overflow-y-auto max-h-[220px] pr-1 scrollbar-hide">
                            {userList.map((user, index) => (
                                <div
                                    key={index}
                                    className="flex items-center text-sm bg-gray-50 p-3 rounded-lg mb-2"
                                >
                                    <div className="w-8 text-gray-500 font-bold pr-2">{index + 1}</div>
                                    <img
                                        src={user.image}
                                        alt="profile"
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                    <div className="flex-1 text-gray-700 px-2">{user.fullName}</div>
                                    <div className="w-16 text-center text-purple-700 font-semibold">
                                        {user.quizResult?.rank ?? "0%"}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>


                    {/*---- popup -------*/}

                    {/* === 100% Quiz Result Popup === */}
                    {showPopup && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                            <div className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] max-w-md text-center relative">
                                {/*-------- Close Button --------*/}
                                <button
                                    onClick={() => setShowPopup(false)}
                                    className="absolute top-2 right-3 text-gray-500 text-xl hover:text-red-600 font-bold"
                                >
                                    &times;
                                </button>


                                {/* <div className="mb-4">
                                    <img
                                        src={popup}
                                        alt="Medal"
                                        className="w-26 h-26 mx-auto"
                                    />
                                </div> */}

                                <div>
                                    <img
                                        src="https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyMnd3YWZ0OGI5azA4Z3UyZjlybTJsenlndnkxdmh0eW10ajB1N20wNyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/1wX5TJZPqVw3HhyDYn/source.gif"
                                        alt=""
                                        className="w-[150px] h-[150px] mx-auto shadow-sm"
                                    />
                                </div>


                                <h2 className="text-2xl font-bold text-green-600 mb-2">Congratulation...</h2>
                                <p className="text-gray-700">You scored a perfect <strong>100%</strong> on your quiz! 🏅</p>


                                <button
                                    onClick={() => setShowPopup(false)}
                                    className="mt-6 px-5 py-2 bg-gradient-to-r from-pink-400 to-violet-500 text-white rounded-lg font-semibold hover:opacity-90"
                                >
                                    Play Again
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </div>
            <div className="pt-[120px]">
                <Footer />
            </div>

        </>
    );
};

export default Dashboard;
