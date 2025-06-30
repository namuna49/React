import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Sidebar from "../../Sidebar";

const Contacts = () => {
  const { token, isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);

  const URL = "https://api.durlavparajuli.com.np/api/admin/contacts";

  const fetchContacts = async () => {
    try {
      const response = await fetch(URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setContacts(data);
      }
    } catch (error) {
      toast.error("Failed to fetch contacts");
    }
  };

  const deleteContact = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact message?"
    );
    if (!confirmed) return;

    try {
      await fetch(`${URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success("Contact deleted successfully");
      fetchContacts();
    } catch (error) {
      toast.error("Failed to delete contact");
    }
  };

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      fetchContacts();
    }
  }, [isLoggedIn]);

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      <main className="flex-1 bg-white text-black p-8 overflow-auto">
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse shadow-md">
            <thead>
              <tr className="bg-gray-200 text-left text-lg">
                <th className="border px-3 py-2">Username</th>
                <th className="border px-3 py-2">Email</th>
                <th className="border px-3 py-2">Message</th>
                <th className="border px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((user) => (
                <tr
                  key={user._id}
                  className="bg-gray-100 text-base border-b border-gray-300"
                >
                  <td className="border px-3 py-2 text-sm">{user.name}</td>
                  <td className="border px-3 py-2 text-sm">{user.email}</td>
                  <td className="border px-3 py-2 text-sm break-words max-w-xs">
                    {user.message}
                  </td>
                  <td className="border px-3 py-2">
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md transition cursor-pointer"
                      onClick={() => deleteContact(user._id)}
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

export default Contacts;
