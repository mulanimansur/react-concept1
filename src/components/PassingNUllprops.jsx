import React from 'react';

function PassingNUllprops(props) {
  return (
    <div>
      <div className="card p-3">
        <h4>
          {props.name === "name not null" ? "Name is null" : props.name}
        </h4>
      </div>
    </div>
  );
}

export default PassingNUllprops;