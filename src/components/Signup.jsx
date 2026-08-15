import React, { useState } from "react";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import img from "../../public/user.png";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    image: "",
  });

  const [imagePreview, setImagePreview] = useState("");
  // password toggle - ternary
  const [showPassword, setShowPassword] = useState(false);
  // validation
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();


  const handleChange = (e) => {
    setFormData((v) => ({ ...v, [e.target.name]: e.target.value }));

    if (e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result);
        setFormData((x) => ({ ...x, image: reader.result }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  //------- validation
  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    if (!formData.image) newErrors.image = "Profile image is required";
    return newErrors;
  };

  //----  submit data
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {


      // localStorage.setItem("signupData", JSON.stringify(formData));
      //========= Save all users to userList
      const existingUsers = JSON.parse(localStorage.getItem("userList")) || [];
      const updatedUsers = [...existingUsers, formData];

      localStorage.setItem("userList", JSON.stringify(updatedUsers));


      Swal.fire({
        title: "Sign Up successfully!",
        icon: "success",
        draggable: true
      });

      setFormData({ fullName: "", email: "", password: "", image: "" });
      setImagePreview(img);

      navigate("/Login");
    }
  };

  return (
    <div className="min-h-screen mt-10 flex items-center justify-center bg-gradient-to-r from-pink-200 to-violet-300 p-4">

      <div
        className="bg-gray-800 rounded-xl p-8 w-full max-w-md shadow-lg"
      >
        <div className="flex justify-center mb-4 relative">
          <label htmlFor="profileImage" className="cursor-pointer">
            <img
              src={imagePreview || img}
              alt="img"
              className="w-20 h-20 rounded-full object-cover shadow-lg"
            />
            <input
              type="file"
              id="profileImage"
              accept="image/*"
              onChange={handleChange}
              className="hidden"
            />
          </label>
        </div>
        {errors.image && <p className="text-red-400 text-sm text-center mb-2">{errors.image}</p>}

        <h2 className="text-center text-white text-xl font-semibold mb-3">Create Your Account</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-1">FULL NAME :</label>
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
            <label className="block text-gray-400 text-sm font-semibold mb-1">EMAIL ADDRESS :</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-transparent bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-semibold mb-1">PASSWORD :</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-transparent bg-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaRegEye />}
              </button>
            </div>
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-full bg-green-400 hover:bg-green-500 text-black font-bold transition"
          >
            Sign Up
          </button>

          <p className="text-center text-sm text-gray-400 mt-4">
            Already Have an Account {"  "}
            <Link to="/Login" className="text-green-400 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </form>


      </div>
    </div>
  );
};

export default Signup;
