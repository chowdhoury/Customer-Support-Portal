import React from 'react';

const ResolvedCard = ({inp}) => {
    return (
      <div className="bg-[#E0E7FF] p-4 shadow-[0_4px_16px_0_rgba(0,0,0,0.25)] rounded-sm flex flex-col gap-4">
        <h2 className="text-[18px] font-semibold text-[#001931]">
          {inp.title}
        </h2>
      </div>
    );
};

export default ResolvedCard;