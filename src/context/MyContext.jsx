import React, { createContext, useState } from "react";
export const contextMine = createContext();

const MyContext = ({children}) => {
  const [title,setTitle] = useState("like i want to")
  return (
    <>
      <contextMine.Provider  value = {{title, setTitle}}>
        {children}
      </contextMine.Provider>
    </>
  );
};

export default MyContext;
