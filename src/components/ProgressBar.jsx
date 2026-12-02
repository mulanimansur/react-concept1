import React from "react";

const ProgressBar = ({ subject, color, percent }) => {
  return (
    <div className="mb-3">

      <h6>{subject}</h6>

      <div className="progress">
        <div
          className={`progress-bar bg-${color}`}
          style={{ width: `${percent}%` }}
        >
          {percent}%
        </div>
      </div>

    </div>
  );
};

export default ProgressBar;