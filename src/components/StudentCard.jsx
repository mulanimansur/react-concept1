const StudentCard = ({ name, course, duration, status }) => {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{course}</p>
        <p className="card-text">Duration: {duration}</p>
        <p className="card-text">Status: {status}</p>
        <span className="badge bg-success">Active</span>
        <button className="btn btn-primary">View Details</button>
      </div>
    </div>
  );
};

export default StudentCard;