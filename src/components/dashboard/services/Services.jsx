import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../Sidebar";
import { toast } from "react-toastify";
import Service from "../../../page/Service";

const Services = () => {
  const { token, logout, isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const URL = "https://api.durlavparajuli.com.np/api/admin/services";

  const fetchServices = async () => {
    try {
      const response = await fetch(URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      console.log("Fetched services:", data);

      if (response.ok) {
        setServices(data);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
    }
    fetchServices();
  }, [logout, isLoggedIn]);

  const deleteService = async (id) => {
    try {
      const confirmed = window.confirm(
        "Are you sure you want to delete this service?"
      );
      if (!confirmed) return;

      await fetch(`${URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Service deleted successfully");
      fetchServices();
    } catch (error) {
      toast.error("Failed to delete service");
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      <main className="flex-1 bg-white text-black p-8 overflow-auto">
        <div className="overflow-x-auto">
          <div className="items-center flex justify-end">
            <Link
              to="/admin/services/add"
              className="bg-fuchsia-900 hover:bg-red-600 text-white text-sm   rounded-md transition cursor-pointer p-4 mb-4"
            >
              Add Service
            </Link>
          </div>
          <table className="w-full border-collapse shadow-md">
            <thead>
              <tr className="bg-gray-200 text-left text-lg">
                <th className="border px-4 py-2">SN</th>
                <th className="border px-4 py-2">Service</th>
                <th className="border px-4 py-2">Description</th>
                <th className="border px-4 py-2">Provider</th>
                <th className="border px-4 py-2">Price</th>
                <th className="border px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service, index) => (
                <tr
                  key={service._id || service.service}
                  className="bg-gray-100 text-base border-b border-gray-300"
                >
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{service.service}</td>
                  <td className="border px-4 py-2">{service.description}</td>
                  <td className="border px-4 py-2">{service.provider}</td>
                  <td className="border px-4 py-2">{service.price}</td>
                  <td className="border px-4 py-2 space-x-2">
                    <Link
                      to={`/admin/service/edit/${service._id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md transition cursor-pointer"
                      onClick={() => deleteService(service._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Services;
