import React, { useState } from "react";
const Tab = () => {
  const [tab, setTab] = useState("JavaScript");
  console.log(tab);
  return (
    <div>
      <button
        onClick={() => setTab("JavaScript")}
        className={
          tab == "JavaScript"
            ? "px-5 py-2 text-black bg-white border-black border-2 text-3xl"
            : "px-5 py-2 text-white bg-black hover:text-black hover:bg-white hover:border-black border-2  cursor-pointer text-3xl"
        }
      >
        JavaScript
      </button>
      <button
        onClick={() => setTab("ReactJs")}
        className={
          tab == "ReactJs"
            ? "px-5 py-2 text-black bg-white border-black border-2 text-3xl"
            : "px-5 py-2 text-white bg-black hover:text-black hover:bg-white hover:border-black border-2  cursor-pointer text-3xl"
        }
      >
        ReactJs
      </button>
      <button
        onClick={() => setTab("NextJs")}
        className={
          tab == "NextJs"
            ? "px-5 py-2 text-black bg-white border-black border-2 text-3xl"
            : "px-5 py-2 text-white bg-black hover:text-black hover:bg-white hover:border-black border-2  cursor-pointer text-3xl "
        }
      >
        NextJs
      </button>
      {tab == "JavaScript" && (
        <p className="text-3xl">JavaScript is a programmig language</p>
      )}
      {tab == "ReactJs" && (
        <p className="text-3xl0">ReactJs is a programmig language</p>
      )}
      {tab == "NextJs" && (
        <p className="text-3xl">NextJs is a programmig language</p>
      )}
    </div>
  );
};

export default Tab;
