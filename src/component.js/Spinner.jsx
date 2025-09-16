import React from "react";

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-full">
      <div
        className="radial-progress animate-spin text-primary"
        style={{ "--value": 70, "--size": "3rem" }}
      ></div>
    </div>
  );
};

export default Spinner;
