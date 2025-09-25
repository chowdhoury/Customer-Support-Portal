import React from 'react';

const TaskStatusCard = ({ inp, handelResolved, viewHandel }) => {
  return (
    <div className="bg-[#FFFFFF] p-4 shadow-[0_4px_16px_0_rgba(0,0,0,0.25)] rounded-sm flex flex-col gap-4">
      <h2 className="text-[18px] font-semibold text-[#001931]">{inp.title}</h2>
      <button
        onClick={() => {
          handelResolved(inp);
          viewHandel(inp);
        }}
        className="btn text-[#FFFFFF] font-semibold bg-[#02A53B]"
      >
        Complete
      </button>
    </div>
  );
};

export default TaskStatusCard;