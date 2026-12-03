function ObjectStudnetProps({ student }) {
  return (
    <div className="card shadow p-3">
      <div className="card-body">

        <h3>{student.name}</h3>
        <p>Student ID: {student.id}</p>
        <p>City: {student.city}</p>
        <p>Course: {student.course}</p>

      </div>
    </div>
  );
}

export default ObjectStudnetProps;