import React, { use, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";
const FormikRegister = () => {
  const [verified, setVerified] = useState(false);
  const { isLoggedIn } = use(AuthContext);
  console.log(isLoggedIn);
  useEffect(() => {
    if (isLoggedIn) {
      navigate("/dashboard");
    }
  }, [isLoggedIn]);

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      phone: "",
      password: "",
      confirmpassword: "",
      image: null,
    },
    validationSchema: Yup.object({
      username: Yup.string("Invalid username").required("UserName is required"),

      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string("Invalid phone").required("Phone is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      confirmpassword: Yup.string()
        .min(6, "Confirm Password must be at least 6 characters")
        .required("Confirm Password is required"),
      image: Yup.mixed().required("Image is required"),
    }),
    onSubmit: async (values) => {
      if (!verified) {
        toast.error("Complete recaptcha verification to continue");
        return;
      }
      await handlePost(values);
    },
  });
  const handleCaptcha = () => {
    setVerified(true);
  };
  const handlePost = async (formData) => {
    const URL = "https://api.durlavparajuli.com.np/api/auth/register";
    try {
      const data = new FormData();
      data.append("username", formData.username);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("password", formData.password);
      data.append("confirmpassword", formData.confirmpassword);
      data.append("image", formData.image);

      const response = await fetch(URL, {
        method: "POST",
        body: data,
      });

      const result = await response.json();
      if (response.ok) {
        formik.resetForm();

        
        toast.success(result.msg);
      } else {
        toast.error(result.extraDetails || result.message);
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
              type="file"
              name="image"
              onChange={(event) => {
                formik.setFieldValue("image", event.currentTarget.files[0]);
              }}
              onBlur={formik.handleBlur}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.image && formik.errors.image && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.image}</p>
            )}
          </div>
          <div>
            <input
              type="text"
              name="username"
              placeholder="UserName"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.username}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.username && formik.errors.username && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.username}
              </p>
            )}
          </div>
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
              type="phone"
              name="phone"
              placeholder="Phone Number"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.phone}</p>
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
          <div>
            <input
              type="password"
              name="confirmpassword"
              placeholder="Confirm Password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.confirmpassword}
              className="w-full px-4 py-3 rounded-lg bg-[#2a3b5f] border border-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {formik.touched.confirmpassword &&
              formik.errors.confirmpassword && (
                <p className="text-red-400 text-sm mt-1">
                  {formik.errors.confirmpassword}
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
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition py-3 rounded-lg font-semibold mt-2"
          >
            Register Now
          </button>
        </form>
        <div className="flex justify-between w-full mt-6">
          <p className="text-sm text-gray-400">Forgot your password?</p>
          <Link to="/login ">
            <p className="text-sm text-red-400 cursor-pointer">Login</p>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default FormikRegister;
