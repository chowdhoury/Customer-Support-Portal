import React from 'react';

const Nav = () => {
    return (
      <div className="navbar border-b-1 border-[#E9E9E9]">
        <div className="navbar-start w-full lg:w-[50%]">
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
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>FAQ</a>
              </li>
              <li>
                <a>Changelog</a>
              </li>
              <li>
                <a>Blog</a>
              </li>
              <li>
                <a>Download</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>
          <a className="text-[#130B2D] text-[24px] font-bold">
            CS — Ticket System
          </a>
        </div>
        <div className="navbar-end lg:flex gap-8">
          <ul className="menu menu-horizontal px-1 gap-8 text-[#000000E5] hidden lg:flex">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>FAQ</a>
            </li>
            <li>
              <a>Changelog</a>
            </li>
            <li>
              <a>Blog</a>
            </li>
            <li>
              <a>Download</a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
          <a className="btn bg-[linear-gradient(125deg,#632EE3_5.68%,#9F62F2_88.38%)] text-[#FFF] font-semibold px-4 py-3 flex gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
            >
              <path
                d="M9.66658 5.66536H5.66658V9.66536H4.33325V5.66536H0.333252V4.33203H4.33325V0.332031H5.66658V4.33203H9.66658V5.66536Z"
                fill="white"
              />
            </svg>
            <span>Button</span>
          </a>
        </div>
      </div>
    );
};

export default Nav;