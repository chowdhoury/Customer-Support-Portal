import React, { use, useState } from "react";
import CustomerTicket from "../CustomerTicket/CustomerTicket";
import TaskStatusCard from "../TaskStatusCard/TaskStatusCard";
import ResolvedCard from "../ResolvedCard/ResolvedCard";

const Tickets = ({
  ticketsData,
  handelInProcess,
  inProgress,
  resolved,
  handelResolved,
}) => {
  const tickets = use(ticketsData);
  const [newTickets, setNewTickets] = useState(tickets);

  const viewHandel = (inp) => {
    setNewTickets((prev) => prev.filter((inps) => inps.id !== inp.id));
  };

  // console.log(newTickets);




  return (
    <div className="flex bg-[#F5F5F5] px-3 md:px-10 mx-auto md:mx-0 pb-20 gap-8 flex-col-reverse lg:flex-row">
      <div className="lg:w-[75%]">
        <h2 className="text-[24px] font-semibold text-[#34485A] mb-4 text-center md:text-start">
          Customer Tickets
        </h2>
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
          {newTickets.map((ticket) => (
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
              <TaskStatusCard
                key={inp.id}
                inp={inp}
                handelResolved={handelResolved}
                viewHandel={viewHandel}
              ></TaskStatusCard>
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
          <div className="flex flex-col gap-4">
            {resolved.map((inp) => (
              <ResolvedCard key={inp.id} inp={inp}></ResolvedCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
