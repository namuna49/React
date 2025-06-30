import React, { use } from 'react'
import { contextMine } from '../context/mycontext';
import Home2 from './Home2';


const About2 = () => {
     const {title , setTitle} = use(contextMine);
      setTitle("do u love me?")
      return (
        <div>
          <div className="bg-black rounded-sm text-white p-2 m-2 text-4xl">
          <div>{title}</div>
          
          </div>
        </div>
      );
    };
export default About2