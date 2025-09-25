import React, { use } from "react";
import CustomerTicket from "../CustomerTicket/CustomerTicket";

const Tickets = ({ ticketsData }) => {
  const tickets = use(ticketsData);
  // console.log(tickets);
  return (
    <div className="flex bg-[#F5F5F5] px-10 pb-20 gap-8 flex-col-reverse lg:flex-row">
      <div className="lg:w-[75%]">
        <h2 className="text-[24px] font-semibold text-[#34485A] mb-4">
          Customer Tickets
        </h2>
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          {tickets.map((ticket) => (
            <CustomerTicket key={ticket.id} ticket={ticket}></CustomerTicket>
          ))}
        </div>
      </div>
      <div className="lg:w-[25%] flex flex-col md:flex-row lg:flex-col md:gap-6 lg:gap-0">
        <div className="mb-10 flex-1 lg:flex-none">
          <h2 className="text-[24px] font-semibold text-[#34485A] mb-4">
            Task Status
          </h2>
          <p className="text-[#627382]">
            Select a ticket to add to Task Status
          </p>
        </div>
        <div className="flex-1 lg:flex-none">
          <h2 className="text-[24px] font-semibold text-[#34485A] mb-4">
            Resolved Task
          </h2>
          <p className="text-[#627382]">No resolved tasks yet.</p>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
