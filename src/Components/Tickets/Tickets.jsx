import React, { use } from "react";
import CustomerTicket from "../CustomerTicket/CustomerTicket";
import TaskStatusCard from "../TaskStatusCard/TaskStatusCard";

const Tickets = ({ ticketsData, handelInProcess, inProgress, resolved }) => {
  const tickets = use(ticketsData);
  // console.log(tickets);
  return (
    <div className="flex bg-[#F5F5F5] px-10 pb-20 gap-8 flex-col-reverse lg:flex-row">
      <div className="lg:w-[75%]">
        <h2 className="text-[24px] font-semibold text-[#34485A] mb-4 text-center md:text-start">
          Customer Tickets
        </h2>
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          {tickets.map((ticket) => (
            <CustomerTicket
              handelInProcess={handelInProcess}
              key={ticket.id}
              ticket={ticket}
            ></CustomerTicket>
          ))}
        </div>
      </div>
      <div className="lg:w-[25%] flex flex-col md:flex-row lg:flex-col md:gap-6 lg:gap-0">
        <div className="mb-10 flex-1 lg:flex-none text-center md:text-start">
          <h2 className="text-[24px] font-semibold text-[#34485A] mb-4">
            Task Status
          </h2>
          <p className={`text-[#627382] ${inProgress.length && "hidden"}`}>
            Select a ticket to add to Task Status
          </p>
          <div className="flex flex-col gap-4">
            {inProgress.map((inp) => (
              <TaskStatusCard key={inp.id} inp={inp}></TaskStatusCard>
            ))}
          </div>
        </div>
        <div className="flex-1 lg:flex-none text-center md:text-start mb-5 md:mb-0">
          <h2 className="text-[24px] font-semibold text-[#34485A] mb-4">
            Resolved Task
          </h2>
          <p className={`text-[#627382] ${resolved.length && "hidden"}`}>
            No resolved tasks yet.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
