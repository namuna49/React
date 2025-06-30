import React, { use, useEffect, useState } from "react";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const URL = "https://api.durlavparajuli.com.np/api/auth/register";

const Contact = () => {
  const [formData, SetFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmpassword: "",
  });

  const navigate = useNavigate();

  const [verified, setVerified] = useState(false);
  const { isLoggedIn } = use(AuthContext);
    console.log(isLoggedIn)
    useEffect(() => {
      if (isLoggedIn) {
        navigate("/dashboard");
      }
    }, [isLoggedIn]);

  const handlePost = async (formData) => {
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok) {
        SetFormData({
          username: "",
          email: "",
          phone: "",
          password: "",
          confirmpassword: "",
        });
        navigate(0)
        toast.success(data.msg);

      } else {
        toast.error(data.extraDetails || data.message);
      }
    } catch (error) {
      toast.error("Error occurred");
      console.log(error);
    }
  };

  const handleInput = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    SetFormData({ ...formData, [name]: value });
  };

  function onChange(value) {
		setVerified(true);
	} 

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmpassword) {
      toast.error("Password and confirm password should match");
      return;
      
    }

    if (!verified) {
			toast.error("Complete recaptcha verfication to continue");
      return
    }
    
    handlePost(formData);
    
  };

  return (
    <div className="flex min-h-screen bg-[#0d0221] items-center justify-center p-6">
      <div className="flex flex-col md:flex-row bg-[#1b1035] rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl">

        <div className="relative flex items-center justify-center bg-gradient-to-r from-cyan-400 to-pink-400 w-full md:w-1/2 p-10 overflow-hidden">

          
          <svg
            className="absolute w-64 h-64 z-0"
            fill="none"
            stroke="url(#gradient)"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00c6ff" />
                <stop offset="100%" stopColor="#ff5ca8" />
              </linearGradient>
            </defs>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 12c2.485 0 4.5-2.015 4.5-4.5S14.485 3 12 3 7.5 5.015 7.5 7.5 9.515 12 12 12zm0 1.5c-2.5 0-7.5 1.25-7.5 3.75V19.5h15v-2.25c0-2.5-5-3.75-7.5-3.75z"
            />
          </svg>

          
          {/* <img src="/images/robot.png" className="relative z-10 h-[40vh]" alt="Robot" /> */}
        </div>

       
        <div className="w-full md:w-1/2 p-8 bg-[#0d0221] text-white">
          <h2 className="text-3xl font-semibold mb-6">Registration Form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm mb-1">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                onChange={handleInput}
                value={formData.username}
                placeholder="Enter your username"
                className="w-full p-3 rounded-md bg-[#1b1035] border border-gray-500 focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm mb-1">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                onChange={handleInput}
                value={formData.email}
                placeholder="Enter your email"
                className="w-full p-3 rounded-md bg-[#1b1035] border border-gray-500 focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm mb-1">Phone</label>
              <input
                type="text"
                id="phone"
                name="phone"
                onChange={handleInput}
                value={formData.phone}
                placeholder="Enter your phone"
                className="w-full p-3 rounded-md bg-[#1b1035] border border-gray-500 focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm mb-1">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                onChange={handleInput}
                value={formData.password}
                placeholder="Enter your password"
                className="w-full p-3 rounded-md bg-[#1b1035] border border-gray-500 focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <div>
              <label htmlFor="confirmpassword" className="block text-sm mb-1">Confirm Password</label>
              <input
                type="password"
                id="confirmpassword"
                name="confirmpassword"
                onChange={handleInput}
                value={formData.confirmpassword}
                placeholder="Confirm your password"
                className="w-full p-3 rounded-md bg-[#1b1035] border border-gray-500 focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <ReCAPTCHA
            sitekey ={'6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI'}
            onChange={onChange}
            />
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-md font-semibold mt-4"
            >
              Register Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
