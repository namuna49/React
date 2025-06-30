import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import Sidebar from "../Sidebar";
import AuthContext from "../../context/AuthContext";

const EditService = () => {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState({
    service: "",
    description: "",
    provider: "",
    price: "",
  });

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await fetch(
          `https://api.durlavparajuli.com.np/api/admin/service/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await response.json();
        if (response.ok) {
          setInitialValues({
            service: data.service || "",
            description: data.description || "",
            provider: data.provider || "",
            price: data.price || "",
          });
        } else {
          toast.error("Failed to fetch service data.");
        }
      } catch (err) {
        toast.error("Something went wrong while fetching service.");
      }
    };

    fetchService();
  }, []);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema: Yup.object({
      service: Yup.string().required("Service name is required"),
      description: Yup.string().required("Description is required"),
      provider: Yup.string().required("Provider is required"),
      price: Yup.number()
        .typeError("Price must be a number")
        .required("Price is required"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await fetch(
          `https://api.durlavparajuli.com.np/api/admin/serviceS/${id}`,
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
          toast.success("Service updated successfully!");
          navigate("/admin/services");
        } else {
          toast.error(result.message || "Failed to update service.");
        }
      } catch (error) {
        toast.error("Something went wrong while updating the service.");
      }
    },
  });

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-semibold mb-6">Edit Service</h1>

        <form onSubmit={formik.handleSubmit} className="space-y-6 w-[75%]">
          <div>
            <label className="block text-lg mb-2">Service Name</label>
            <input
              type="text"
              name="service"
              value={formik.values.service}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Service Name"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.service && formik.errors.service && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.service}
              </p>
            )}
          </div>

          <div>
            <label className="block text-lg mb-2">Description</label>
            <input
              type="text"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Service Description"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.description}
              </p>
            )}
          </div>

          <div>
            <label className="block text-lg mb-2">Provider</label>
            <input
              type="text"
              name="provider"
              value={formik.values.provider}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Your Provider"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.provider && formik.errors.provider && (
              <p className="text-red-400 text-sm mt-1">
                {formik.errors.provider}
              </p>
            )}
          </div>

          <div>
            <label className="block text-lg mb-2">Price</label>
            <input
              type="text"
              name="price"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Service Price"
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-md outline-none focus:ring-2 focus:ring-fuchsia-700"
            />
            {formik.touched.price && formik.errors.price && (
              <p className="text-red-400 text-sm mt-1">{formik.errors.price}</p>
            )}
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="bg-fuchsia-900 hover:bg-red-600 text-white text-sm font-medium rounded-md transition duration-300 p-3 cursor-pointer"
            >
              Update Service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditService;
