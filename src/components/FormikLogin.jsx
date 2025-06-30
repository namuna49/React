import React, { use, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import AuthContext from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [verified, setVerified] = useState(true);
  const { isLoggedIn, login, setToken } = use(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      if (!verified) {
        toast.error("Complete recaptcha verification to continue");
        return;
      }
      console.log(values);
      // toast.success("Login successful!");
      // login();
      handleLogin(values);
      resetForm();
    },
  });

  const handleCaptcha = () => {
    setVerified(true);
  };
  const handleLogin = async (formData) => {
    const URL = "https://api.durlavparajuli.com.np/api/auth/login";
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
        navigate('/')
        toast.success(data.msg);
        setToken(data?.token)
        localStorage.setItem("token", data?.token);
      } else {
        toast.error(data.extraDetails || data.message);
      }
    } catch (error) {
      toast.error("Error occurred");
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-tr from-[#141e30] to-[#243b55] px-4">
      <div className="bg-[#1f2a40] text-white rounded-xl shadow-lg w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center mb-8">Welcome Back</h2>
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          <div className="flex justify-center">
            <ReCAPTCHA
              sitekey={"6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"}
              onChange={handleCaptcha}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition cursor-pointer py-3 rounded-lg font-semibold mt-2"
          >
            Log In
          </button>
        </form>
        <div className="flex justify-between w-full mt-6">
          <Link to ="/reset">< p className="text-sm text-gray-400">Forgot your password?</p></Link>
 
  <Link to="/formikregister ">
  <p className="text-sm text-red-400 cursor-pointer">Register Here</p>
  </Link>
</div>

        
      </div>
    </div>
  );
};

export default LoginForm;
