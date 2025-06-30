import React from "react";
const Voter = () => {
  const age = 60;
  return (
    <>
      {age >= 20 && age < 40 && <div>you are teen</div>}
      {age >= 40 && age < 50 && <div> you are adult </div>}
      {age >= 50 && age < 100 && <div> you are senior citizen </div>}

      {/* {age >= 18 ? (
        <div>you are eligible to vote</div>
      ) : (
        <div> you are not eligible to vote</div>
      )} */}
    </>
  );
};
export default Voter;
