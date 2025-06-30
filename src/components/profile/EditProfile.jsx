import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import AuthContext from "../../context/AuthContext";

const EditProfile = () => {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState(null);

  const [initialValues, setInitialValues] = useState({
    username: "",
    email: "",
    phone: "",
    image: null,
  });

  useEffect(() => {
    if (user) {
      setInitialValues({
        username: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
        image: null,
      });
    }
  }, [user]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^\d+$/, "Phone must be a number")
        .required("Phone number is required"),
    }),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append("username", values.username || user.username);
        formData.append("email", values.email || user.email);
        formData.append("phone", values.phone || user.phone);
        if (values.image) {
          formData.append("image", values.image);
        }

        const response = await fetch(
          "https://api.durlavparajuli.com.np/api/auth/edit-profile",
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: formData,
          }
        );

        const result = await response.json();

        if (response.ok) {
          toast.success("Profile updated successfully!");
          navigate("/profiledetail");
        }
      } catch (error) {
        toast.error("Error occurred while updating profile.");
        console.error(error);
      }
    },
  });

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center px-4 py-8">
      <div className="bg-[#1f0027] p-8 rounded-2xl shadow-xl border border-fuchsia-800 w-full max-w-xl">
        <h1 className="text-3xl font-semibold text-center mb-6 text-fuchsia-300">Edit Profile</h1>

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          {/* Image upload and preview */}
          <div className="flex flex-col items-center space-y-3">
            <img
              src={
                imagePreview ||
                (user?.image && `https://api.durlavparajuli.com.np/public/${user.image}`)
              }
              alt="Preview"
              className="w-32 h-32 rounded-full object-contain bg-white border-4 border-fuchsia-500 shadow cursor-pointer"
            />
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(event) => {
                const file = event.currentTarget.files[0];
                formik.setFieldValue("image", file);
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => setImagePreview(reader.result);
                  reader.readAsDataURL(file);
                }
              }}
              onBlur={formik.handleBlur}
              className="cursor-pointer text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-fuchsia-900 file:text-white hover:file:bg-fuchsia-700"
            />
            {formik.touched.image && formik.errors.image && (
              <p className="text-red-400 text-sm">{formik.errors.image}</p>
            )}
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Your Username"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.username && formik.errors.username && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Email"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm mb-2">Phone</label>
            <input
              type="text"
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Phone Number"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.phone}</p>
            )}
          </div>

          {/* Submit */}
          <div className="text-center pt-2">
            <button
              type="submit"
              className="bg-fuchsia-900 hover:bg-red-600 text-white text-sm font-medium rounded-md transition duration-300 px-6 py-3 cursor-pointer"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
