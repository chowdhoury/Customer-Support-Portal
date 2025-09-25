import React from "react";
import backImg from "../../assets/vector1.png";

const Hero = ({ inProgress, resolved }) => {
  return (
    <div className="flex flex-col md:flex-row text-center px-3 md:px-10 bg-[#F5F5F5] py-20 gap-6">
      <div className="flex-1 h-[250px] rounded-[8px] flex relative items-center justify-center bg-gradient-to-tr from-[#632EE3] to-[#9F62F2] p-10">
        <img src={backImg} alt="" className="absolute top-0 left-0" />
        <div>
          <p className="text-[24px] text-[#FFF] font-medium">In-Progress</p>
          <h1 className="text-[60px] text-[#ffffff] font-semibold mt-4">
            {inProgress.length}
          </h1>
        </div>
        <img
          src={backImg}
          className="transform scale-x-[-1] absolute top-0 right-0"
          alt=""
        />
      </div>
      <div className="flex-1 h-[250px] rounded-[8px] flex relative items-center justify-center bg-gradient-to-r from-[#54CF68] to-[#00827A] p-10">
        <img src={backImg} alt="" className="absolute top-0 left-0" />
        <div>
          <p className="text-[24px] text-[#FFF] font-medium">Resolved</p>
          <h1 className="text-[60px] text-[#ffffff] font-semibold mt-4">{ resolved.length}</h1>
        </div>
        <img
          src={backImg}
          className="transform scale-x-[-1] absolute top-0 right-0"
          alt=""
        />
      </div>
    </div>
  );
};

export default Hero;
