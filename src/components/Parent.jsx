import React from "react";
import Children from "./Children";

const Parent = () => {
  return (
    <>
      <div className="flex flex-wrap justify-evenly gap-2 ">
        <Children title={"I'm Dikshya"} />
      </div>
    </>
  );
};

export default Parent;
