import React, { use } from 'react'
import { contextMine } from '../context/mycontext';
import Contact2 from './Contact2';

const Check = () => {
    const {title } = use(contextMine);
    
    return (
      <div>
          
        <div className="bg-black rounded-sm text-white p-2 m-2 text-4xl">
        <div>{title}</div>
         
        </div>
          
      </div>
    );
  };

export default Check