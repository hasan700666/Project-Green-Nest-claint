import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import toast, { Toaster } from "react-hot-toast";

import leaf1 from "../assets/pngwing.com.png";
import leaf2 from "../assets/pngwing2.com.png";

const AboutTree = () => {
  const [tree, SetTree] = useState(null);
  const data = useLoaderData();

  //console.log(data);

  const { id } = useParams();

  //console.log(id);

  useEffect(() => {
    const finddata = data.find((data) => id == data.plantId);
    //console.log(finddata);

    SetTree(finddata);
  }, []);

  const hendlefrom = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;

    if (name && email) {
      e.target.reset();
      toast.success("Successful!");
    } else {
      toast.error("Please, enter your name and email!");
    }
  };

  //console.log(tree);

  return (
    <div>
      <div>
        <Toaster />
      </div>
      <div className="text-7xl font-bold text-center my-5">About Plants</div>
      <div className="flex justify-center items-center">
        <div>
          <img src={leaf1} className="md:w-70 hidden" alt="" />
        </div>
        <div>
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center p-6">
              <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">
                {/* Left Side - Image */}
                <div className="bg-[#f8f8ec] flex items-center justify-center p-4">
                  <img
                    src={tree?.image}
                    alt="tree_img"
                    className="rounded-xl shadow-md w-full max-w-xs object-cover"
                  />
                </div>

                {/* Right Side - Info */}
                <div className="p-6 space-y-4">
                  <h2 className="text-2xl font-semibold text-[#176b39]">
                    {tree?.plantName}
                  </h2>
                  <p className="text-gray-600 text-sm italic">
                    Decorative Plant • Provided by{" "}
                    <span className="font-medium text-[#176b39]">
                      {tree?.providerName}
                    </span>
                  </p>

                  <p className="text-gray-700">{tree?.description}</p>

                  <div className="grid grid-cols-2 gap-y-3 text-sm pt-2">
                    <div>
                      <p className="text-gray-500">Category</p>
                      <p className="font-medium">{tree?.category}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Care Level</p>
                      <p className="font-medium">{tree?.careLevel}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Price</p>
                      <p className="font-medium">${tree?.price}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Rating</p>
                      <p className="font-medium">⭐ {tree?.rating}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Available Stock</p>
                      <p className="font-medium">{tree?.availableStock}</p>
                    </div>
                  </div>

                  <div className="flex sm:block justify-center items-center"><button className="mt-4 btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]  px-4 py-2 rounded-lg  transition-all">
                    Add to Cart
                  </button></div>
                </div>
              </div>
            </div>
            <div className="m-10">
              <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="hero-content flex-col lg:flex-row-reverse">
                  <div className="card-body bg-[#f8f8ec] rounded-4xl pb-15">
                    <h1 className="text-5xl font-bold m-10 text-center">
                      Book Consultation!
                    </h1>
                    <form onSubmit={hendlefrom}>
                      <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input
                          type="text"
                          className="input w-full"
                          placeholder="Enter your name"
                          name="name"
                        />
                        <label className="label">Email</label>
                        <input
                          type="email"
                          className="input w-full"
                          placeholder="Email"
                          name="email"
                        />
                        <button className="btn btn-neutral mt-4 md:mx-20 sm:mx-40 mx-30">
                          Book Now
                        </button>
                      </fieldset>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <img src={leaf2} alt="" className="md:w-70 hidden" />
        </div>
      </div>
    </div>
  );
};

export default AboutTree;
