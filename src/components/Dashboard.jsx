import React, { use,  useEffect } from "react";

import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Dashboard = () => {
  const {isLoggedIn, logout, user} = use(AuthContext)
  const navigate = useNavigate()
  useEffect(()=>{
    if (!isLoggedIn){
      navigate("/login")
    }
  } , [isLoggedIn])
 
  return (
    <div className="flex  h-screen bg-gray-100flex items-center justify-center min-h-screen bg-gradient-to-tr from-[#141e30] to-[#243b55] px-4">
      <div className="bg-[#1f2a40] shadow-lg rounded-2xl p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold text-white">Welcome {user?.username},</h1>
        <p className="mt-4 text-white">This is your dashboard. Have a great day ahead!</p>
        <button onClick={()=>logout()} className="mt-6 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600  text-white  shadow-md cursor-pointer hover:opacity-90 transition  rounded-lg font-semibold">
         Log Out
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
