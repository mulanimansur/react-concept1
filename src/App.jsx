import Card from "./components/Card";
import ProductCard from "./components/ProductCard";
import StudentCard from "./components/StudentCard";

function App() {
  return (
    <>
      {/* Heading */}
   

      {/* Match Cards */}

{/* Match Cards */}
<div className="container my-4 mt-5 ">
  <h1>Welcome to concepts</h1>

  <div className="match-container ">

    <div className="card ">
      <div className="card-body bg-dark text-white">
        <h5>Todays Match NZ vs India</h5>
        <p>India vs New Zealand cricket match.</p>
        <button className="btn btn-primary">Read More</button>
      </div>
    </div>

    <div className="card">
      <div className="card-body bg-dark text-white">
        <h5>Todays Match Sri vs Aus</h5>
        <p>Sri Lanka vs Australia cricket match.</p>
        <button className="btn btn-primary">Read More</button>
      </div>
    </div>

    <div className="card">
      <div className="card-body bg-dark text-white">
        <h5>No Match Today</h5>
        <p>Cards support images, text, links and more.</p>
        <button className="btn btn-primary">Read More</button>
      </div>
    </div>

  </div>
</div>



      <hr />

      {/* Student Details */}


    <h2 className="text-center bg-danger my-4">Student Details</h2>

<div className="container my-4">
  <div className="student-container">

    {/* Student 1 */}
    <div className="card p-3 m-2 shadow">
      <div className="card-body">
        <h5 className="card-title">Neha Marathe</h5>
        <p className="card-text">Course: MERN STACK</p>
        <p className="text-primary">Duration: 7 Months</p>
        <span className="badge bg-success">Active</span>
      </div>
    </div>

    {/* Student 2 */}
    <div className="card p-3 m-2 shadow">
      <div className="card-body">
        <h5 className="card-title">Aniket Shirke</h5>
        <p className="card-text">Course: Data Analytics</p>
        <p className="text-primary">Duration: 8 Months</p>
        <span className="badge bg-success">Active</span>
      </div>
    </div>

    {/* Student 3 */}
    <div className="card p-3 m-2 shadow">
      <div className="card-body">
        <h5 className="card-title">Ananya Nikam</h5>
        <p className="card-text">Course: Cyber Security</p>
        <p className="text-primary">Duration: 5 Months</p>
        <span className="badge bg-success">Active</span>
      </div>
    </div>

    {/* Student 4 */}
    <div className="card p-3 m-2 shadow">
      <div className="card-body">
        <h5 className="card-title">Saloni Bhat</h5>
        <p className="card-text">Course: Java Full Stack</p>
        <p className="text-primary">Duration: 6 Months</p>
        <span className="badge bg-success">Active</span>
      </div>
    </div>

  </div>
</div>

      <hr />

      {/* Product Cards */}
      <h2 className="text-center my-4">Our Products</h2>

      <div className="container my-4">
        <div className="row g-3">

          <div className="col-md-4">
            <ProductCard
              image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
              title="Nike Shoes"
              price="2999"
              description="Stylish and comfortable shoes."
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
              title="Smart Watch"
              price="1999"
              description="Modern smart watch."
            />
          </div>

          <div className="col-md-4">
            <ProductCard
              image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
              title="Headphones"
              price="1499"
              description="Enjoy your favourite music."
            />
          </div>

        </div>
      </div>

    </>
  );
}

export default App;