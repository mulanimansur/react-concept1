const Card = ({ title, description }) => {
  return (
    <div className="container">
      <div className="row">

        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">{ title }</h5>
              <p className="card-text">{description}</p>
                Some quick example text to build on
              
              <button className="btn btn-primary">
                Read More
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Card;