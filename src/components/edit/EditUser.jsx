import React, { useContext, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Sidebar from "../Sidebar";
import AuthContext from "../../context/AuthContext";

const EditUser = () => {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(
          `https://api.durlavparajuli.com.np/api/admin/user/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await res.json();
        if (res.ok) {
          setUser(data);
        } else {
          toast.error("Failed to fetch user data.");
        }
      } catch (err) {
        toast.error("Something went wrong while fetching user.");
      }
    };

    fetchUser();
  }, []);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      username: user?.username || "",
      email: user?.email || "",
      phone: user?.phone || "",
      isAdmin: user?.isAdmin || false,
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string().required("Phone is required"),
    }),
    onSubmit: async (values) => {
      await editUser(values);
    },
  });

  const editUser = async (values) => {
    try {
      const res = await fetch(
        `https://api.durlavparajuli.com.np/api/admin/users/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        }
      );
      if (res.ok) {
        toast.success("User updated successfully!");

        navigate("/admin/user");
      } else {
        const error = await res.json();
        toast.error(error.message || "Failed to update user.");
      }
    } catch (err) {
      toast.error("Something went wrong while updating user.");
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-semibold mb-6">Edit User</h1>

        <form onSubmit={formik.handleSubmit} className="space-y-6 w-[75%]">
          <div>
            <label className="block text-lg mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Username"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.username && formik.errors.username && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.username}
              </p>
            )}
          </div>

          <div>
            <label className="block text-lg mb-2">Email</label>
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

          <div>
            <label className="block text-lg mb-2">Phone</label>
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

          <div>
            <label className="block text-lg mb-2">Admin Role</label>
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="isAdmin"
                  value={true}
                  checked={formik.values.isAdmin === true}
                  onChange={() => formik.setFieldValue("isAdmin", true)}
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="isAdmin"
                  value={false}
                  checked={formik.values.isAdmin === false}
                  onChange={() => formik.setFieldValue("isAdmin", false)}
                />
                <span>No</span>
              </label>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-fuchsia-900 hover:bg-red-600 text-white text-sm font-medium rounded-md transition duration-300 p-3 cursor-pointer"
            >
              Update User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;
