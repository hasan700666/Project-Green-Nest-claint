import React from "react";

const TreeExperts = ({ data }) => {
  //console.log(data);
  return (
    <div className=" ">
      <div className="m-auto">
        <div className="card bg-base-100 w-96 shadow-sm h-150 ">
          <figure className="px-10 pt-10">
            <img
              src={data.image}
              alt="Shoes"
              className="rounded-xl w-100 h-100 object-cover"
            />
          </figure>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{data.name}</h2>
            <p>{data.institution}</p>
            <div className="font-bold">
              <p>
                {data.specialization}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreeExperts;
