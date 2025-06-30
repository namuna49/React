import React, { use } from "react";
import { contextMine } from "../context/mycontext";

const Children = () => {
  const { title, setTitle } = use(contextMine);
  setTitle("as if im into you");
  return (
    <div>
      <div className="bg-black rounded-sm text-white p-2 m-2 text-4xl">
        <div>{title}</div>
       
      </div>
    </div>
  );
};
export default Children;
