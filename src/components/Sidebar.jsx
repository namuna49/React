import React from "react";
import { FaRegUser } from "react-icons/fa";
import { GrServices } from "react-icons/gr";
import { IoIosContacts } from "react-icons/io";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-black p-6 text-green-400 space-y-6">
      <Link
        to={"/admin/user"}
        className="  pl-2 flex items-center gap-2 hover: text-green-300 "
      >
        <FaRegUser />
        Users
      </Link>
      <Link
        to={"/admin/contacts"}
        className=" pl-2 flex items-center gap-2 hover: text-green-300 "
      >
        <IoIosContacts />
        Contact
      </Link>
      <Link
        to={"/admin/services"}
        className=" pl-2 flex items-center gap-2 hover: text-green-300 "
      >
        <GrServices />
        Services
      </Link>
    </aside>
  );
};

export default Sidebar;
