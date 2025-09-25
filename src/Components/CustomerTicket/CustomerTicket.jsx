import React, { useState } from "react";

const CustomerTicket = ({ ticket, handelInProcess }) => {
  // console.log(ticket)
  const { id, title, description, customer, priority, status, createdAt } =
    ticket;
  const [open, setOpen] = useState(true);
  return (
    <div
      className="bg-[#FFFFFF] p-4 shadow-[0_4px_16px_0_rgba(0,0,0,0.25)] rounded-sm cursor-pointer"
      onClick={() => {
        handelInProcess(ticket);
        setOpen(false);
      }}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-[#001931] text-[18px] font-medium">{title}</h3>
        <p
          className={`${
            open ? "text-[#0B5E06]" : "text-[#9C7700]"
          } font-medium py-1 px-3 rounded-full ${
            open ? "bg-[#B9F8CF]" : "bg-[#F8F3B9]"
          } `}
        >
          <span className={`${open ? "text-[#02A53B]" : "text-[#FEBB0C]"}`}>
            <i className="fa-solid fa-circle"></i>
          </span>{" "}
          {open ? "Open" : "In- Progress"}
        </p>
      </div>
      <p className="overflow-hidden text-ellipsis line-clamp-2 text-[#627382] mt-2 mb-4">
        {description}
      </p>
      <div className="flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <p className="text-[#627382] font-medium text-[14px]">#{id}</p>
          <p
            className={`${
              priority.toUpperCase() === "HIGH"
                ? "text-[#F83044]"
                : priority.toUpperCase() === "MEDIUM"
                ? "text-[#FEBB0C]"
                : "text-[#02A53B]"
            } font-medium text-[14px]`}
          >
            {priority.toUpperCase()} PRIOPITY
          </p>
        </div>

        <div className="flex items-center text-[#627382] text-[14px]">
          <p className="mr-4">{customer}</p>
          <p className="flex items-center gap-1">
            <span className="text-[20px]">
              <i className="fa-regular fa-calendar"></i>
            </span>
            {createdAt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerTicket;
