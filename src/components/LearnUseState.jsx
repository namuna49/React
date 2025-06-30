import React, { useState } from "react";

const LearnUseState = () => {
  const [count, setCount] = useState(0);
  

 
  const handleIncrease = () => {
    setCount(count + 1);
  };
  const handleDecrease = () => {
    if (count >0) {
        setCount(count - 1);
    }
   
  };
  return (
    <div>
      <h1>{count}</h1>

      <select name="" id="">
        <option value="">1</option>
        <option value="">2</option>
        <option value="">3</option>
        <option value="">4</option>
        <option value="">5</option>
        <option value="">6</option>
        <option value="">7</option>
        <option value="">8</option>
        <option value="">9</option>
        <option value="">10</option>
        <option value="">11</option>
        <option value="">12</option>
      </select>

      <button
        onClick={handleIncrease}
        className="px-5 py-2 bg-black text-white text-4xl"
      >
        
        +
      </button>
      <button
      
        onClick={handleDecrease}
        className="px-5 py-2 bg-black text-white text-4xl"
      >
        -
      </button>
    </div>
  );
};

export default LearnUseState;
