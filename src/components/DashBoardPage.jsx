import React, { useEffect, useState } from 'react';
import Footer from './Footer';

const DashBoardPage = () => {
    const [userList, setUserList] = useState([]);
    const [topUsers, setTopUsers] = useState([]);

    useEffect(() => {
        const list = JSON.parse(localStorage.getItem("userList")) || [];

        
        //======= Filter only users with 100% rank
        const topScorers = list.filter(
            (user) => user?.quizResult?.rank === "100%"
        ).slice(0,3); 

        setUserList(list);
        setTopUsers(topScorers);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-r from-pink-200 to-violet-300 py-10 px-4 sm:px-8">
            
            <div className="max-w-5xl mx-auto bg-white/20 rounded-2xl shadow-lg p-6 mt-[170px] ">

                <h2 className="text-2xl font-bold text-center text-gray-800 mb-8 " style={{ fontFamily: 'Exo_2' }}> <span className='text-rose-600'>All</span> Users List</h2>

                <div className="flex text-sm font-semibold text-gray-600 border-b pb-3 mb-3" style={{ fontFamily: 'Exo_2' }}>
                    <div className="w-12" >ID</div>
                    <div className="w-16">Image</div>
                    <div className="flex-1">Full Name</div>
                    <div className="w-28 text-center">Email</div>
                    <div className="w-20 text-center">Rank</div>
                </div>

                <div className="overflow-y-auto h-auto pr-1 pt-2 scrollbar-hide" style={{ fontFamily: 'Exo_2' }}>
                    {
                        userList.map((user, index) => (
                            <div key={index} className="flex items-center text-sm bg-gray-50/40 hover:bg-gray-100/30 p-3 rounded-lg mb-2">
                                <div className="w-8 font-bold text-gray-600 pr-2 ">{index + 1}</div>
                                <img
                                    src={user.image}
                                    alt="profile"
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <div className="flex-1 px-6 text-gray-700">{user.fullName}</div>
                                <div className=" text-xs text-gray-500 text-center truncate">{user.email}</div>
                                <div className="w-20 text-center text-purple-700 font-semibold">
                                    {user.quizResult?.rank ?? "0%"}
                                </div>
                            </div>
                        ))}
                </div>

            </div>
            {/* ===== Top 3 Section ===== */}
            {topUsers.some(user => user?.quizResult?.rank === "100%") && (
                <>
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-8 mt-6" style={{ fontFamily: 'Exo_2' }}>
                        🏆 <span className='text-violet-600'>Top 3 Performers</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[80%] mx-auto">
                        {topUsers.map((user, index) => (
                            <div key={index} className="bg-white/70 p-4 rounded-xl shadow-md text-center border-t-4 border-violet-400">
                                <img
                                    src={user.image}
                                    alt="top-user"
                                    className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-violet-500"
                                />
                                <span className="inline-block mt-4 bg-violet-200 text-xl text-pink-800 px-3 py-1 rounded-full font-semibold">
                                    #{index + 1} 🥇
                                </span>
                                <h3 className="text-lg font-bold mt-2 text-gray-700">{user.fullName}</h3>
                                <div className="mt-2 text-purple-800 font-semibold text-sm">
                                    Rank: {user.quizResult?.rank ?? "0%"}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}



            <div className='pt-[100px]'>
                <Footer />
            </div>
        </div>
    );
};

export default DashBoardPage;
