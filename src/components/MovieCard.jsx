import React from "react";
const MovieCard = (props) => {
  return (
    <div className="max-w-xs rounded-2xl overflow-hidden shadow-lg bg-white p-4">
      <img
        className="w-[200px] h-[250px] object-cover rounded-xl"
        src={props.image}
        alt={"poster"}
      />
      <div className="mt-4">
        <h2 className="text-xl font-bold text-red-600">{props.title}</h2>
        <p className=" mt-1 text-blue-600">Release Date:{props.releaseDate}</p>
        <p className="text-green-800 mt-1">Director:{props.director}</p>
      </div>
    </div>
  );
};
export default MovieCard;
