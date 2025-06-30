import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

const Reset = () => {
  const URL = "https://api.durlavparajuli.com.np/api/auth/forgot";
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const response = await fetch(URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        const data = await response.json();
        console.log("Response:", data);

        if (response.ok) {
          toast.success("Verification email sent successfully!");
          resetForm();
        } else {
          toast.error(data.message || "Something went wrong!");
        }
      } catch (error) {
        console.error("Error:", error);
        toast.error("Failed to send verification email.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <form
        onSubmit={formik.handleSubmit}
        className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-lg"
      >
        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          Forget Password
        </h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Email Address
          </label>
          <input
            type="text"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter your email"
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-400 text-xs mt-1">
              {formik.errors.email}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold rounded-md transition duration-300 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Verification Email"}
        </button>
      </form>
    </div>
  );
};

export default Reset;
