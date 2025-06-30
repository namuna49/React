import React, { Children, use } from "react";
import { contextMine } from "../context/mycontext";

const Home2 = () => {
     const {title , setTitle} = use(contextMine);
      setTitle("home sweet home")
      return (
        <div>
          <div className="bg-black rounded-sm text-white p-2 m-2 text-4xl">
            
          <div>{title}</div>
          
          </div>
        </div>
      );
    };
export default Home2;











