import React, { use } from "react";
import { contextMine } from "../context/mycontext";
import About2 from "./About2";

const Contact2 = () => {
  const { title, setTitle } = use(contextMine);
  setTitle("Contacting u ");
  return (
    <div>
      <div className="bg-black rounded-sm text-white p-2 m-2 text-4xl">
        <div>{title}</div>
      </div>
    </div>
  );
};
export default Contact2;
