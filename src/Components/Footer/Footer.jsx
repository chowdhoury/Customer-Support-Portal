import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#000000] px-10">
      <div className="text-white  flex flex-col md:flex-row flex-wrap gap-10 py-20 lg:justify-around justify-center items-center md:items-start lg:gap-0 text-center md:text-start">
        <div className="max-w-[350px]">
          <h1 className="text-[#FFFFFF] text-[24px] font-bold mb-4">
            CS — Ticket System
          </h1>
          <p className="text-justify text-[#A1A1AA]">
            CS — Ticket System is a lightweight, web-based helpdesk that
            centralizes customer requests, streamlines team workflows, and
            speeds up resolution times. With an intuitive interface for agents
            and a clear status model (Open → In Progress → Resolved), CS helps
            support teams prioritize high-impact issues, collaborate on tricky
            tickets, and deliver consistent, fast customer service.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-[#A1A1AA]">
          <h3 className="text-[#FFFFFF] text-[20px] font-medium">Company</h3>
          <p>About Us</p>
          <p>Our Mission</p>
          <p>Contact Saled</p>
        </div>
        <div className="flex flex-col gap-4 text-[#A1A1AA]">
          <h3 className="text-[#FFFFFF] text-[20px] font-medium">Services</h3>
          <p>Products & Services</p>
          <p>Customer Stories</p>
          <p>Download Apps</p>
        </div>
        <div className="flex flex-col gap-4 text-[#A1A1AA]">
          <h3 className="text-[#FFFFFF] text-[20px] font-medium">
            Information
          </h3>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Join Us</p>
        </div>
        <div className="flex flex-col gap-4 text-[#A1A1AA]">
          <h3 className="text-[#FFFFFF] text-[20px] font-medium">
            Social Links
          </h3>
          <p className="flex items-center gap-1">
            <span className="text-white text-[20px]">
              <i className="fa-brands fa-square-x-twitter"></i>
            </span>
            @CS — Ticket System
          </p>
          <p className="flex items-center gap-1">
            <span className="text-white text-[20px]">
              <i className="fa-brands fa-square-linkedin"></i>
            </span>
            @CS — Ticket System
          </p>
          <p className="flex items-center gap-1">
            <span className="text-white text-[20px]">
              <i className="fa-brands fa-square-facebook"></i>
            </span>
            @CS — Ticket System
          </p>
          <p className="flex items-center gap- justify-center md:justify-start">
            <span className="text-white text-[20px]">
              <i className="fa-solid fa-square-envelope"></i>
            </span>
            support@cst.com
          </p>
        </div>
      </div>
      <hr className="text-[#E5E7EB] opacity-20 h-[1px]" />
      <div>
        <p className="text-[#FAFAFA] text-center py-[30px]">
          &copy; 2025 CS — Ticket System. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
