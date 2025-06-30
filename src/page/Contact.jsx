import React, { useRef, useState } from "react";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import { toast } from "react-toastify";

const URL = "https://api.durlavparajuli.com.np/api/form/contact";
const Contact = () => {
  const [formData, SetFormData] = useState({});

  const handlePost = async (formData) => {
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        toast.success(data.msg);
        // alert(data.msg);
        SetFormData({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch (error) {
      toast.error("Error occured");
      console.log(error);
    }
  };
  const handleInput = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    SetFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    handlePost(formData);

    //  const UserNameRef = useRef(null);
    //   const EmailRef = useRef(null);
    //   const MessageRef = useRef(null);

    // const handleSubmit = (e) => {
    //   e.preventDefault();
    //   SetFormData({
    //     name: UserNameRef.current.value,
    //        email: EmailRef.current.value,
    //        message: MessageRef.current.value,
    //   })

    // const formData = {

    //   name: UserNameRef.current.value,
    //   email: EmailRef.current.value,
    //   message: MessageRef.current.value,
    // };
    // console.log(formData);};
  };
  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-r from-gray-50 to-gray-300 p-10">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-2xl text-center border-t-4 border-fuchsia-500">
        <h2 className="text-5xl font-extrabold mb-6 text-fuchsia-600">
          Get in Touch
        </h2>
        <p className="text-lg text-gray-700">Connect with me</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            // ref={UserNameRef}
            name="name"
            onChange={handleInput}
            value={formData.name}
            placeholder="UserName"
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-300 shadow-sm"
          />
          <input
            type="email"
            name="email"
            onChange={handleInput}
            // ref={EmailRef}
            value={formData.email}
            placeholder="Email"
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-300 shadow-sm"
          />

          <textarea
            placeholder="Message"
            name="message"
            onChange={handleInput}
            value={formData.message}
            // ref={MessageRef}
            rows="5"
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-300 shadow-sm"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-fuchsia-600 text-white p-4 rounded-lg hover:bg-fuchsia-700 transition duration-300 shadow-md"
          >
            Send Message
          </button>
        </form>

        <div className="mt-6 text-lg text-gray-700">
          <p>You can also reach me at:</p>
          <p className="flex items-center justify-center text-gray-900 font-semibold">
            <FaEnvelope className="mr-2 text-fuchsia-600" />
            dikshya@example.com
          </p>
          <p className="flex items-center justify-center text-gray-900 font-semibold">
            <FaPhone className="mr-2 text-fuchsia-600" /> +977-985556130
          </p>
        </div>
      </div>
    </div>
  );
};
export default Contact;
