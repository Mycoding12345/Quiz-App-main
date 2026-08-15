import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AdminSignup = () => {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();


    const handleLogin = () => {
        const newErrors = {};
        if (!name.trim()) newErrors.name = "Admin name is required";
        if (!password.trim()) newErrors.password = "Password is required";
        if (!email.trim()) newErrors.email = "email is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (name === 'admin' && password === '1234' && email === 'admin@gmail.com') {
            localStorage.setItem('isAdmin', true);
            navigate('/AdminLogin');
        } else {
            setErrors({
                name: "Invalid admin name",
                password: "Invalid admin password",
                email: "Invalid admin email",
            });
        }

        console.log("Admin Name: ", name);
        console.log("Password: ", password);
        console.log("Email: ", email);

    };
    return (
        <div>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-200 to-violet-300 p-4">
                <div className="bg-gray-800 rounded-xl p-8 w-full max-w-md shadow-lg">
                    <h2 className="text-center text-white text-[25px] font-semibold mb-8" style={{ fontFamily: 'Exo_2' }}>Admin Signup</h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-gray-400 text-sm font-semibold mb-2">Admin Name:</label>
                            <input
                                type="text"
                                placeholder="Enter Admin Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2 rounded-lg border border-transparent bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
                            />
                            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                        </div>



                        <div className='mb-2'>
                            <label className="block text-gray-400 text-sm font-semibold mb-2">Email:</label>
                            <input
                                type="email"
                                placeholder="Enter Admin email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 rounded-lg border border-transparent bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
                            />
                            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                        </div>

                        <div className='mb-2'>
                            <label className="block text-gray-400 text-sm font-semibold mb-2">Password:</label>
                            <input
                                type="password"
                                placeholder="Enter Admin Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 rounded-lg border border-transparent bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
                            />
                            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
                        </div>

                        <button
                            onClick={handleLogin}
                            className="w-full py-2 rounded-full bg-green-400 hover:bg-green-500 text-black font-bold transition"
                        >
                            Signup
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminSignup
