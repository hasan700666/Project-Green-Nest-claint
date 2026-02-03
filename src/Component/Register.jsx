import React, { use, useState } from "react";
import { AuthContext } from "../Context/AuthContext/AuthContext";
import { NavLink, useNavigate } from "react-router";
import toast, { Toaster } from "react-hot-toast";
import { GoogleAuthProvider } from "firebase/auth";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

import leaf1 from "../assets/pngwing.com.png";
import leaf2 from "../assets/pngwing2.com.png";

const googleProvider = new GoogleAuthProvider();

const Register = () => {
  const [sow, setSow] = useState(false);
  const { createUser, signInWithGoogle, updateUser, SetUser, user } =
    use(AuthContext);
  const navegate = useNavigate();

  const hendleSubmit = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    const name = e.target.name.value;
    const photo = e.target.photo.value;

    //console.log(name, !photo);

    if (!name) {
      toast.error("Please, enter your name!");
      return;
    } else if (!email) {
      toast.error("Please, enter your email!");
      return;
    } else if (!photo) {
      toast.error("Please, enter your photo-URL!");
      return;
    } else if (!password) {
      toast.error("Please, enter your password!");
      return;
    }

    const ChackUpperCase = /[A-Z]/;
    const ChackLowerCase = /[a-z]/;
    const ChackEigthChracter = /^.{6,}$/;

    if (!ChackUpperCase.test(password)) {
      toast.error("Password Must Have a Upper case");
      return;
    } else if (!ChackLowerCase.test(password)) {
      toast.error("Password Must Have a Lower case");
      return;
    } else if (!ChackEigthChracter.test(password)) {
      toast.error("Password Must Have a 6 character");
      return;
    }

    createUser(email, password)
      .then((result) => {
        updateUser(name, photo)
          .then((result) => {
            SetUser({ ...user, displayName: name, photoURL: photo });
            navegate("/");
            e.target.reset();
          })
          .catch((e) => {
            console.log(e);
          });
        navegate("/");
      })
      .catch((e) => {
        console.log(e);
        toast.error("Enter a different email");
      });
  };

  const hendleGoogleProvider = () => {
    signInWithGoogle(googleProvider)
      .then((result) => {
        navegate("/");
      })
      .catch((e) => {
        console.log(e);
        toast.error("Error");
      });
  };

  const hendleSow = () => {
    setSow(!sow);
  };
  return (
    <div className="flex justify-center items-center">
      <div>
        <Toaster />
      </div>
      <div>
        <img src={leaf1} alt="" className="lg:w-70 md:w-50 hidden" />
      </div>
      <div className="m-10">
        <div className="flex-col lg:flex-row-reverse">
          <div className="card w-full shrink-0 shadow-2xl bg-[#f8f8ec]">
            <div className="card-body bg-[#f8f8ec] rounded-4xl pb-15">
              <form onSubmit={hendleSubmit}>
                {" "}
                <fieldset className="fieldset">
                  <h1 className="text-5xl font-bold m-10 text-center">Register now!</h1>
                  <label className="label">Name</label>
                  <input
                    type="text"
                    className="input w-full"
                    placeholder="Name"
                    name="name"
                  />
                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input w-full"
                    placeholder="Email"
                    name="email"
                  />
                  <label className="label">Photo-URL</label>
                  <input
                    type=""
                    className="input w-full"
                    placeholder="Photo-URL"
                    name="photo"
                  />
                  <label className="label">Password</label>

                  <div className="flex justify-between">
                    <input
                      type={sow ? "text" : "password"}
                      className="input w-full"
                      placeholder="Password"
                      name="password"
                    />
                    <button className="btn" type="button" onClick={hendleSow}>
                      {sow ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                  <button className="btn btn-neutral mt-4">Register</button>
                </fieldset>
              </form>
              <button
                className="btn bg-white text-black border-[#e5e5e5]"
                onClick={hendleGoogleProvider}
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
              <div>
                Already have an account?{" "}
                <NavLink to="/login">
                  <samp className="text-blue-500 font-bold underline">
                    Log in
                  </samp>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <img src={leaf2} alt="" className="lg:w-70 md:w-50 hidden" />
      </div>
    </div>
  );
};

export default Register;
