import React, { useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import AuthContext from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ProfileChangePassword = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      confirmPassword: "",
      password: "",
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .min(6, "New password must be at least 6 characters")
        .required("New password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please confirm your new password"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await fetch(
          "https://api.durlavparajuli.com.np/api/auth/change-password",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(values),
          }
        );

        const result = await res.json();

        if (res.ok) {
          toast.success("Password changed successfully!");
          formik.resetForm();
          navigate("/profiledetail");
        } else {
          toast.error(result.message || "Failed to change password.");
        }
      } catch (error) {
        toast.error("Something went wrong.");
        console.error(error);
      }
    },
  });

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center px-4 py-8">
      <div className="bg-[#1f0027] p-8 rounded-2xl shadow-xl border border-fuchsia-800 w-full max-w-xl">
        <h1 className="text-3xl font-semibold text-center mb-6 text-fuchsia-300">
          Change Password
        </h1>

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          {/* New Password */}
          <div>
            <label className="block text-sm mb-2">New Password</label>
            <input
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter new password"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm mb-2">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Re-enter new password"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="text-red-400 text-sm mt-1">
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>

          {/* Submit Button */}
          <div className="text-center pt-2">
            <button
              type="submit"
              className="bg-fuchsia-900 hover:bg-red-600 text-white text-sm font-medium rounded-md transition duration-300 px-6 py-3 cursor-pointer"
            >
              Change Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileChangePassword;
