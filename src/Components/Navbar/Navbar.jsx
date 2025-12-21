import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import logo from "./../.././assets/Gemini_Generated_Image_jm2j7tjm2j7tjm2j.png"

import photo from "./../.././assets/png-clipart-computer-icons-avatar-icon-design-avatar-heroes-computer-wallpaper-thumbnail.png"
import useAuth from '../useAuth/useAuth';




const Navbar = () => {

const {user,loaading} = useAuth() || {};


if(loaading)return <p>loading...</p>



const [theme,setTheme] = useState(localStorage.getItem("theme") || "light")

useEffect(()=>{
    const html = document.querySelector("html")
    html.setAttribute("data-theme",theme)
    localStorage.setItem("theme",theme)

},[theme])


const handkeTheme = (checked) => {
setTheme(checked ? "dark" : "light")

};






    return (
      <div className="navbar  bg-base-100 shadow-sm">
        <div className=" sm:w-10/12 w-11/12 mx-auto flex items-center justify-between">
          <div className="navbar-start mr-8 sm:mr-0">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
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
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow z-10"
              >
                <li>
                  <NavLink
                    to={"/"}
                    className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                  >
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to={"/books"}
                    className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                  >
                    Books
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to={"/dashboard"}
                    className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                  >
                    Dashboard
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to={"/login"}
                    className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                  >
                    Login
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to={"/register"}
                    className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                  >
                    Register
                  </NavLink>
                </li>
                <div className="ml-2 mt-1">
                  <label className="toggle text-base-content">
                    <input
                      type="checkbox"
                      value="synthwave"
                      className="theme-controller"
                      onChange={(e) => handkeTheme(e.target.checked)}
                    />

                    <svg
                      aria-label="sun"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2"
                        fill="none"
                        stroke="currentColor"
                      >
                        <circle cx="12" cy="12" r="4"></circle>
                        <path d="M12 2v2"></path>
                        <path d="M12 20v2"></path>
                        <path d="m4.93 4.93 1.41 1.41"></path>
                        <path d="m17.66 17.66 1.41 1.41"></path>
                        <path d="M2 12h2"></path>
                        <path d="M20 12h2"></path>
                        <path d="m6.34 17.66-1.41 1.41"></path>
                        <path d="m19.07 4.93-1.41 1.41"></path>
                      </g>
                    </svg>

                    <svg
                      aria-label="moon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                      </g>
                    </svg>
                  </label>
                </div>
              </ul>
            </div>

            <a className="  flex justify-center items-center">
              <div className="sm:h-20 sm:w-20 h-10 w-10 rounded-full">
                <img src={logo} alt="" />
              </div>
              <div className="text-gradiant font-bold sm:font-extrabold sm:text-4xl">
                BookCourier
              </div>
            </a>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li>
                <NavLink
                  to={"/"}
                  className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={"/books"}
                  className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                >
                  Books
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={"/dashboard"}
                  className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                >
                  Dashboard
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={"/login"}
                  className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                >
                  Login
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={"/register"}
                  className="text-gradiant sm:font-bold sm:text-xl text-sm font-semibold"
                >
                  Register
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="navbar-end">
            <div className="ml-2 mt-1 hidden md:flex mr-2">
              <label className="toggle text-base-content">
                <input
                  type="checkbox"
                  value="synthwave"
                  className="theme-controller"
                  onChange={(e) => handkeTheme(e.target.checked)}
                />

                <svg
                  aria-label="sun"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2"></path>
                    <path d="M12 20v2"></path>
                    <path d="m4.93 4.93 1.41 1.41"></path>
                    <path d="m17.66 17.66 1.41 1.41"></path>
                    <path d="M2 12h2"></path>
                    <path d="M20 12h2"></path>
                    <path d="m6.34 17.66-1.41 1.41"></path>
                    <path d="m19.07 4.93-1.41 1.41"></path>
                  </g>
                </svg>

                <svg
                  aria-label="moon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                  </g>
                </svg>
              </label>
            </div>

            <div className="w-10 h-10 ">
              {" "}
              <img
                className="w-full h-full rounded-full object-cover border-2 border-amber-200 shadow-md bg-amber-100"
                src={user ? user?.photoURL : photo}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    );
};

export default Navbar;