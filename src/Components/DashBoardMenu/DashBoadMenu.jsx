// import { getAuth } from 'firebase/auth';
import { IoMdMenu } from "react-icons/io";
import AOS from "aos";
import "aos/dist/aos.css";

import React, { useState } from 'react';
import {
  FaHome,
  FaShoppingBag,
  FaUserAlt,
  FaFileInvoiceDollar,
  FaBookMedical,
  FaBook,
  FaClipboardList,
  FaUsers,
  FaTasks,
  FaSignOutAlt,
  FaChartBar,
} from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router';

import { signOut } from "firebase/auth";
import { auth } from '../../FireBase/Firebase';
import useAuthUserRole from '../authUserRole/useAuthUserRole';
import useAuth from '../useAuth/useAuth';
import Spiner from "../Spiner/Spiner";

const DashBoadMenu = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [toggle, setToggle] = useState(false);

  const { data, isPending } = useAuthUserRole();
  if (isPending) return <Spiner></Spiner>;

  const role = data.data.role;

  // aos

  AOS.init({
    mirror: true,
    once: false,
    easing: "ease-in-out",
  });

  const handleToggle = () => {
    setToggle(!toggle);
  };

  const handleLogOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful.

        navigate("/login");
      })
      .catch((error) => {
        // An error happened.
      });
  };

  console.log(toggle);

  // ${
  //               toggle ? "flex" : "hidden"
  //       /dashboard/my-whitelist      } `}

  return (
    <div>
      <IoMdMenu
        onClick={handleToggle}
        className="bg-base-200 text-4xl ml-2 sm:hidden"
      />
      <div className={`h-screen ${toggle ? "flex" : "hidden"} sm:flex`}>
        <ul className={`menu bg-base-200 text-base-content min-h-full  p-4 `}>
          {role === "customer" && (
            <div>
              <li>
                <NavLink
                  to="/dashboard/my-orders"
                  className="font-bold text-gradiant text-xl "
                >
                  <FaShoppingBag className="inline-block text-blue-400 mr-2 text-xl" />
                  My Orders
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/my-profile"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaUserAlt className="inline-block text-blue-400 mr-2 text-xl" />
                  My Profile
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/my-whitelist"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaUserAlt className="inline-block text-blue-400 mr-2 text-xl" />
                  My WhiteList
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/invoice"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaFileInvoiceDollar className="inline-block text-blue-400 mr-2 text-xl" />
                  Invoices
                </NavLink>
              </li>
            </div>
          )}

          {/* laynrian */}

          {role === "librarian" && (
            <div>
              <li>
                <NavLink
                  to="/dashboard/addbook"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaBookMedical className="inline-block text-blue-400 mr-2 text-xl" />
                  Add Book
                </NavLink>
              </li>

              {/* /dashboard/orders */}

              <li>
                <NavLink
                  to="/dashboard/mybooks"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaBook className="inline-block text-blue-400 mr-2 text-xl" />
                  My Books
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/orders"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaBook className="inline-block text-blue-400 mr-2 text-xl" />
                  All Orders
                </NavLink>
              </li>
            </div>
          )}

          {/* common filed */}

          {(role === "admin" || role === "librarian") && (
            <div>
              <li>
                <NavLink
                  to="/dashboard/statistics"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaChartBar className="inline-block text-blue-400 mr-2 text-xl" />
                  Statistics
                </NavLink>
              </li>
            </div>
          )}

          {/*  */}
          {/* /dashboard/statistics */}
          {/* admin menu */}

          {role === "admin" && (
            <div>
              <li>
                <NavLink
                  to="/dashboard/allusers"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaUsers className="inline-block text-blue-400 mr-2 text-xl" />
                  All Users
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/managebook"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaTasks className="inline-block text-blue-400 mr-2 text-xl" />
                  Manage Books
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/adminprofile"
                  className="font-bold text-gradiant text-xl"
                >
                  <FaUserAlt className="inline-block text-blue-400 mr-2 text-xl" />
                  Admin Profile
                </NavLink>
              </li>
            </div>
          )}

          <div className="flex py-5 items-end  h-[calc(100vh-280px)]">
            <div className="w-12 h-12  rounded-full">
              <img
                src={user?.photoURL}
                className="w-full h-full rounded-full object-cover border-2 border-amber-200 shadow-md bg-amber-100"
                alt=""
              />
            </div>
            <div className=" ">
              <li>
                <NavLink
                  onClick={handleLogOut}
                  className="font-bold text-gradiant text-xl"
                >
                  <FaSignOutAlt className="inline-block text-blue-400 mr-2 text-xl" />
                  Logout
                </NavLink>
              </li>
            </div>
          </div>
        </ul>
      </div>
    </div>
  );
};

export default DashBoadMenu;