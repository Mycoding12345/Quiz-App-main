import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ fullName: "", password: "" });
    const [errors, setErrors] = useState({});


    const handleChange = (e) => {
        setFormData((v) => ({ ...v, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { fullName, password } = formData;
        const errors = {};

        if (!fullName.trim()) errors.fullName = "Name is required";
        if (!password.trim()) errors.password = "password is required";

        if (Object.keys(errors).length > 0) {
            setErrors(errors);
            return;
        }

        //----------------  signup data get on login page
        const userList = JSON.parse(localStorage.getItem("userList")) || [];
        const matchedUser = userList.find(
            (user) => user.fullName === fullName && user.password === password
        );

        if (matchedUser) {

            localStorage.setItem("signupData", JSON.stringify(matchedUser)); // ========= Set current user
            Swal.fire({
                title: "Login successfully!",
                icon: "success",
                draggable: true
            });
            navigate("/DashBoard");
        } else {
            setErrors({
                fullName: "Name not match & plase match with your signup full name !! ",
                password: "password not match & please match with your signup password !!",
            });
        }

    };

    return (
        <div className="min-h-screen mt-8 flex items-center justify-center bg-gradient-to-r from-pink-200 to-violet-300 p-4">

            <div
                className="bg-gray-800 rounded-xl p-8 w-full max-w-md shadow-lg"  >
                <h2 className="text-center text-white text-[25px] font-semibold mb-8">Login to Your Account</h2>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-gray-400 text-sm font-semibold mb-2">FULL NAME :</label>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Enter Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="w-full px-4 py-2 rounded-lg border border-transparent bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
                        />
                        {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                        <label className="block text-gray-400 text-sm font-semibold mb-2">password :</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-2 rounded-lg border border-transparent bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
                        />
                        {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
                    </div>

                    <p className="text-center text-sm text-gray-400 mt-4">
                        I'm already a member!{"  "}
                        <Link to="/Signup" className="text-green-400 font-semibold hover:underline">
                            Sign Up
                        </Link>
                    </p>

                    <button
                        type="submit"
                        className="w-full py-2 rounded-full bg-green-400 hover:bg-green-500 text-black font-bold transition"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
