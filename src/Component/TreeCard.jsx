import React from "react";
import { NavLink } from "react-router";

const TreeCard = ({ data }) => {
  //console.log(data);

  return (
    <div className="m-auto">
      <div className="card bg-base-100 w-96 shadow-sm">
        <NavLink to={`/plant_details/${data.plantId}`}>
          <figure className="px-10 pt-10">
            <img src={data.image} alt="Shoes" className="rounded-xl w-100 h-60 object-cover" />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{data.plantName}</h2>
            <p>{data.description}</p>
            <div className="card-actions">
              <button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]">Buy Now</button>
            </div>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default TreeCard;
