import React from 'react';

function BOOleanButtonDisable({ Disable }) {
  return (
    <div>
      <button
        className="btn btn-primary"
        disabled={Disable}
      >
        Disabled Button
      </button>
    </div>
  );
}

export default BOOleanButtonDisable;