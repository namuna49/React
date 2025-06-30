import React, { useState } from "react";

const ShowHide = () => {
  const [show, setShow] = useState(false);
  const handleToggle = () => {
    setShow(!show);
  };
  return (
    <div className="text-center">
      <button
        onClick={handleToggle}
        className="px-5 py-2 bg-black text-white text-4xl"
      >
        Show/Hide
      </button>
      {/* <button
        onClick={handleToggle}
        className="px-5 py-2 bg-black text-white text-4xl"
      >
        {" "}
        Show/Hide
      </button> */}
      {show && (
        <p className="mt-4 text-xl">Hello, It's me Dikshya, now im visible!</p>
      )}
      {/* //&& works as if here. */}
    </div>
  );
};
export default ShowHide;
