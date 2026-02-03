import React, { use, useState } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../../Context/AuthContext/AuthContext";
import img from "../../assets/tree.jpg";
import { IoMdArrowDropdownCircle } from "react-icons/io";
import { IoMdArrowDroprightCircle } from "react-icons/io";
import Login from "../Login";

const Header = () => {
  const { user, singOut } = use(AuthContext);

  const [drop, setDrop] = useState(null);

  //console.log(user?.displayName);
  //console.log(user?.photoURL);

  const li = (
    <>
      <NavLink to="/">
        <li className=" font-semibold btn btn-ghost hover:bg-[#176b39] hover:text-[#f8f8ec]">
          Home
        </li>
      </NavLink>
      <NavLink to="plants">
        <li className=" font-semibold btn btn-ghost hover:bg-[#176b39] hover:text-[#f8f8ec]">
          Plants
        </li>
      </NavLink>
      <NavLink to="MyProfile">
        <li className=" font-semibold btn btn-ghost hover:bg-[#176b39] hover:text-[#f8f8ec]">
          My Profile
        </li>
      </NavLink>
    </>
  );

  const hendleSingOut = () => {
    singOut()
      .then(() => {
        //console.log("sing out successful");
      })
      .catch((e) => {
        //console.log(e);
      });
  };

  const toggle = () => {
    setDrop(!drop);
  };

  return (
    <div className="navbar shadow-sm bg-[#f8f8ec]">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {li}
          </ul>
        </div>
        <div className="flex items-center btn btn-ghost hover:bg-[#176b39] hover:text-[#f8f8ec]">
          <img className="w-10 rounded-full " src={img} alt="" />
          <a className=" text-xl">GreenNest</a>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{li}</ul>
      </div>
      <div className="navbar-end gap-3">
        {user ? (
          <>
            <img className="w-10 rounded-full" src={user?.photoURL} alt="" />

            <div className="dropdown dropdown-end" onClick={toggle}>
              <div
                tabIndex={0}
                role="button"
                className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]"
              >
                {drop ? (
                  <IoMdArrowDropdownCircle />
                ) : (
                  <IoMdArrowDroprightCircle />
                )}
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
              >
                <li className="p-3 text-center font-bold">
                  Welcome {user?.displayName}
                </li>
                <li className="my-2">
                  <NavLink
                    to="/MyProfile"
                    className="w-full btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]"
                  >
                    <p>My Profile</p>
                  </NavLink>
                </li>
                <li>
                  <button
                    className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]"
                    onClick={hendleSingOut}
                  >
                    Log Out
                  </button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <NavLink to="login">
              <button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]">
                Login
              </button>
            </NavLink>
            <NavLink to="register">
              <button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]">
                Register{" "}
              </button>
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
