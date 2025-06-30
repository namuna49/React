import React from "react";
import { Link } from "react-router-dom";
const NewServiceCard = (props) => {
  return (
    <div>
      <div className="bg-fuchsia-400 rounded-sm text-white p-2 m-2">
        <Link to={`/Newservice/${props.id}`}>{props.title} </Link>{" "}
      </div>
    </div>
  );
};
export default NewServiceCard;
