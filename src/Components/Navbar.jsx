import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import logo from "../assets/product-quality.png";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logOut } = useContext(AuthContext);
  const handleLogout = async () => {
    await logOut();
    navigate("/login");
  };
  return (
    <>
      <div className="navbar bg-base-100 px-4">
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm gap-4 dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <NavLink to="/">Home</NavLink>
              <NavLink to="/allQuires">All Quires</NavLink>
              <NavLink to="/addQuires">Add Quires</NavLink>
              <NavLink to="/myQuires">My Quires</NavLink>
              <NavLink to="/allRecommended">All Recommended</NavLink>
              <NavLink to="/myRecommended">My Recommended</NavLink>
            </ul>
          </div>
          <Link to="/" className="flex items-center">
            <img className="w-12 h-12" src={logo} alt="" />
            <h1 className="btn btn-ghost text-2xl text-blue-800">
              ChoiceGenie
            </h1>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-4">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/addQuires">Add Quires</NavLink>
            <NavLink to="/allQuires">All Quires</NavLink>
            <NavLink to="/myQuires">My Quires</NavLink>
            <NavLink to="/allRecommended">All Recommended</NavLink>
            <NavLink to="/myRecommended">My Recommended</NavLink>
          </ul>
        </div>

        <div className="navbar-end gap-3">
          {user && user?.email ? (
            <div className="flex justify-center items-center gap-3">
              <img
                title={user?.displayName}
                className="w-11 rounded-full"
                src={user?.photoURL}
                alt="Profile-photo"
              />

              <button
                onClick={handleLogout}
                className="rounded-full bg-red-500 px-6 py-2 text-white transition-all duration-300 hover:scale-90"
              >
                LogOut
              </button>
            </div>
          ) : (
            <div className="flex justify-center items-center gap-3">
              <NavLink
                to="/login"
                className="rounded-full bg-sky-600 px-6 py-2 text-white transition-all duration-300 hover:scale-90"
              >
                Log In
              </NavLink>
              <NavLink
                to="/registration"
                className="rounded-full bg-sky-600 px-6 py-2 text-white transition-all duration-300 hover:scale-90"
              >
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
