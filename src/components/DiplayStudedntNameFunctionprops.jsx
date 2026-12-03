import React from 'react'

function DiplayStudedntNameFunctionprops({ name,showdetails }) {
  return (
    <div>
      <div className="card">
        <h4>{name}</h4>
        <button className='btn btn-primary' onClick={showdetails}>Show Details</button>

      </div>
    </div>
  )
}

export default DiplayStudedntNameFunctionprops

