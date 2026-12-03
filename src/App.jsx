// import Card from "./components/Card";
// import ProductCard from "./components/ProductCard";
// import StudentCard from "./components/StudentCard";
// import Accordian from "./components/Accordian";

// import ProgressBar from "./components/ProgressBar";
// import OnjectStudentProps from "./components/OnjectStudentProps";

// function App() {
//   // const employees=[{ id: 1,
//   //    name: "ram patil",
//   //     designation: "Software Engineer",
//   //      salary: 50000 },
//   //      { id: 2,
//   //       name: "Jane Smith",
//   //        designation: "Product Manager",
//   //         salary: 60000 },
//   //         { id: 3,
//   //          name: "pranav shinde",
//   //           designation: "UX Designer",
//   //            salary: 55000 },
//   //            { id: 4,
//   //             name: "Emily Davis",
//   //              designation: "Data Analyst",
//   //               salary: 45000 }
//   //     ]
//   const studentData={
//     name: "pranav shinde",
//     rollNo: 101,
//     city: "Pune",
//     Course: "MERN STACK"
//   }
//   return (

    
//     <>
//     {/* h1
//       {/* Heading */}
   

//       {/* Match Cards */}

// {/* Match Cards */}
// {/* {/* <div className="container my-4 mt-5 ">
//   <h1>Welcome to concepts</h1>

//   <div className="match-container ">

//     <div className="card ">
//       <div className="card-body bg-dark text-white">
//         <h5>Todays Match NZ vs India</h5>
//         <p>India vs New Zealand cricket match.</p>
//         <button className="btn btn-primary">Read More</button>
//       </div>
//     </div>

//     <div className="card">
//       <div className="card-body bg-dark text-white">
//         <h5>Todays Match Sri vs Aus</h5>
//         <p>Sri Lanka vs Australia cricket match.</p>
//         <button className="btn btn-primary">Read More</button>
//       </div>
//     </div>

//     <div className="card">
//       <div className="card-body bg-dark text-white">
//         <h5>No Match Today</h5>
//         <p>Cards support images, text, links and more.</p>
//         <button className="btn btn-primary">Read More</button>
//       </div>
//     </div>

//   </div>
// </div> */}



//       <hr />

//       {/* Student Details */}


//     {/* <h2 className="text-center bg-danger my-4">Student Details</h2> */}

// <div className="container my-4">
//   <div className="student-container">

//     {/* Student 1 */}
//     <div className="card p-3 m-2 shadow">
//       <div className="card-body">
//         <h5 className="card-title">Neha Marathe</h5>
//         <p className="card-text">Course: MERN STACK</p>
//         <p className="text-primary">Duration: 7 Months</p>
//         <span className="badge bg-success">Active</span>
//       </div>
//     </div>

//     {/* Student 2 */}
//     <div className="card p-3 m-2 shadow">
//       <div className="card-body">
//         <h5 className="card-title">Aniket Shirke</h5>
//         <p className="card-text">Course: Data Analytics</p>
//         <p className="text-primary">Duration: 8 Months</p>
//         <span className="badge bg-success">Active</span>
//       </div>
//     </div>

//     {/* Student 3 */}
//     <div className="card p-3 m-2 shadow">
//       <div className="card-body">
//         <h5 className="card-title">Ananya Nikam</h5>
//         <p className="card-text">Course: Cyber Security</p>
//         <p className="text-primary">Duration: 5 Months</p>
//         <span className="badge bg-success">Active</span>
//       </div>
//     </div>

//     {/* Student 4 */}
//     <div className="card p-3 m-2 shadow">
//       <div className="card-body">
//         <h5 className="card-title">Saloni Bhat</h5>
//         <p className="card-text">Course: Java Full Stack</p>
//         <p className="text-primary">Duration: 6 Months</p>
//         <span className="badge bg-success">Active</span>
//       </div>
//     </div>

//   </div>
// </div>

//       <hr />

//       {/* Product Cards */}
//       {/* <h2 className="text-center my-4">Our Products</h2> */}

//       <div className="container my-4">
//         <div className="row g-3">

//           <div className="col-md-4">
//             <ProductCard
//               image="https://www.gonoise.com/cdn/shop/files/Artboard_1_copy_3_a8054b9b-9210-4eb4-99b1-01980d4fae45.png?v=1790791396&width=3840"
              
//               title="Nose smart watche"
//               price="1599"
//               description="Stylish and functional smartwatch."
              
//             />
            
//           </div>
          

//           <div className="col-md-4">
//             <ProductCard
//               image="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-18-pro-storage-select-202609-6-3inch-burgundy?wid=5120&hei=2880&fmt=webp&qlt=90&.v=bWJkMkhPcEx6UUVqWENFMVBnVEdQRkIvTXY5NjBUQVhVcnFORUt4SFI2Qkw2Q2RnK2tERUhJQTgxMHUrMnNwdlhzSUJDbFphV28rUDZheklkTlo1a2c3b3pFWnhZZ2g0M0pRR0pEdHVSRUZJUGxzSXh6L0NQd2tYZ1RLbDdLWFdiZ0F0OXlmemtHT1N5cmdjTndaM2ZR&traceId=1"
//               title="I phone 18"
//               price="167900"
//               description="Latest model with advanced features."
              
//             />  

//           </div>

//           <div className="col-md-4">
//             <ProductCard
//               image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
//               title="Headphones"
//               price="1499"
//               description="Enjoy your favourite music."
//             />
//           </div>

//         </div>
//       </div>
//       <hr />
      
// {/* Accordion Section */}


// <div className="container my-5 py-4">

//   {/* Heading */}
//   <div className="text-center mb-5">
//     <span className="badge bg-dark px-3 py-2 mb-3">
//       FAQ
//     </span>

//     <h2 className="fw-bold display-6">
//       Frequently Asked Questions
//     </h2>

//     <p className="text-muted">
//       Find answers to the most common questions about our platform.
//     </p>

//     <hr className="w-25 mx-auto border-primary border-3 opacity-100" />
//   </div>

//   {/* Accordion */}
//   <div className="row justify-content-center">
//     <div className="col-lg-8 col-md-10">

//       <div className="accordion shadow-sm" id="faqAccordion">

//         <Accordian
//           id="one"
//           title="How does our platform work?"
//           content="Our platform provides simple and effective solutions to help users get started easily."
//         />

//         <Accordian
//           id="two"
//           title="What is React?"
//           content="React is a JavaScript library used to build modern, interactive and reusable user interfaces."
//         />

//         <Accordian
//           id="three"
//           title="What is JavaScript?"
//           content="JavaScript is a powerful programming language used to make websites dynamic and interactive."
//         />

//       </div>

//     </div>
//   </div>

//   {/* Footer Text */}
//   <div className="text-center mt-5">
//     <p className="text-muted mb-2">
//       Still have questions?
//     </p>
//     <button className="btn btn-primary px-4 rounded-pill">
//       Contact Us
//     </button>
//   </div>

// </div>


// <div className="col-md-65">
 
// {/* My Skills */}

// <div className="container my-5">

//   <h2 className="text-center mb-4">My Skills</h2>

//   <div className="col-md-8 mx-auto">

//     <ProgressBar
//       subject="React"
//       color="primary"
//       percent={80}
//     />

//     <ProgressBar
//       subject="JavaScript"
//       color="success"
//       percent={90}
//     />

//     <ProgressBar
//       subject="CSS"
//       color="info"
//       percent={70}
//     />

//   </div>

// </div>
      
// </div>
// <hr />

// {/* Employee Details */}

// <div className="container mb-5 mt-4">

//   <h2 className="text-center mb-4">Employee Details</h2>

//   <table className="table table-bordered table-striped table-hover text-center">

//     <thead className="table-dark">
//       <tr>
//         <th>ID</th>
//         <th>Name</th>
//         <th>Designation</th>
//         <th>Salary</th>
//       </tr>
//     </thead>

//     <tbody>
//       {employees.map((emp) => (
//         <tr key={emp.id}>
//           <td>{emp.id}</td>
//           <td>{emp.name}</td>
//           <td>{emp.designation}</td>
//           <td>₹{emp.salary}</td>
//         </tr>
//       ))}
//     </tbody>

//   </table>

// </div>




// {/* PUMA PRODUCT */}

// <div className="col-md-4 px-1">
//   <div className="row gx-0">

//     {/* PUMA */}
//     <div className="col-md-4 ">
//       <button className="btn btn-primary"
//         data-bs-toggle="modal"
//         data-bs-target="#pumaModal">
//         Puma Details
//       </button>

//       <div className="modal fade" id="pumaModal" tabIndex="-1">
//         <div className="modal-dialog">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h5 className="modal-title">Puma Details</h5>
//               <button className="btn-close" data-bs-dismiss="modal"></button>
//             </div>

//             <div className="col-md-4 px-1">
//               <p>Brand Name: Puma</p>
//               <p>Price: ₹2000</p>
//               <p>Description: Good Quality</p>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" data-bs-dismiss="modal">
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//     {/* NIKE */}
//     <div className="col-md-4">
//       <button className="btn btn-success"
//         data-bs-toggle="modal"
//         data-bs-target="#nikeModal">
//         Nike Details
//       </button>

//       <div className="modal fade" id="nikeModal" tabIndex="-1">
//         <div className="modal-dialog">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h5 className="modal-title">Nike Details</h5>
//               <button className="btn-close" data-bs-dismiss="modal"></button>
//             </div>

//             <div className="modal-body">
//               <p>Brand Name: Nike</p>
//               <p>Price: ₹2500</p>
//               <p>Description: Premium Quality</p>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" data-bs-dismiss="modal">
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//     {/* ADIDAS */}
//     <div className="col-md-4">
//       <button className="btn btn-danger"
//         data-bs-toggle="modal"
//         data-bs-target="#adidasModal">
//         Adidas Details
//       </button>

//       <div className="modal fade" id="adidasModal" tabIndex="-1">
//         <div className="modal-dialog">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h5 className="modal-title">Adidas Details</h5>
//               <button className="btn-close" data-bs-dismiss="modal"></button>
//             </div>

//             <div className="modal-body">
//               <p>Brand Name: Adidas</p>
//               <p>Price: ₹3000</p>
//               <p>Description: Comfortable Shoes</p>
//             </div>

//             <div className="modal-footer">
//               <button className="btn btn-secondary" data-bs-dismiss="modal">
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//   </div>
// </div> */
// <hr /> */



// <div className = "container">
//   <div classname = "row">
// <div className = "col-md-4">
//   <OnjectStudentProps Student = {studentData}/>
// </div>
//   </div>

// </div>

//     </>
//   );
// }

// export default App;


import OnjectStudentProps from "./components/OnjectStudentProps";
import PassingNUllprops from "./components/PassingNUllprops";

function App() {

  // Student Array
  const studentData = [
    {
      id: 1,
      name: "Pratik",
      city: "Pune",
      course: "Full Stack Development"
    },
    {
      id: 2,
      name: "Karan",
      city: "Karad",
      course: "Web Developer"
    },
    {
      id: 3,
      name: "Mansor",
      city: "Karad",
      course: "Web Developer"
    }
  ];

  // Technology Array
  const techlist = [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap"
  ];

  // Student Name Array
  const studentList = ["Rahul"];

  // Employee Name Array
  const employeeList = ["Pratik", "Karan", "Mansor"];

  return (
    <>
      <h1 className="text-center my-4">Welcome to Concepts</h1>

    

      {/* Student Cards */}
      <div className="container mt-4">
        <h2>Student Details</h2>

        <div className="row">
          {studentData.map((student) => (
            <div className="col-md-4 mb-3" key={student.id}>
              <OnjectStudentProps student={student} />
            </div>
          ))}
        </div>
      </div>

      <hr />

      {/* Technology List */}
      <div className="container mt-4">
        <h2>Our Technologies</h2>

        <div className="row">
          <div className="col-md-6">
            {techlist.map((tech, index) => (
              <div className="card p-3 mb-2" key={index}>
                <h5>{tech}</h5>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr />

      {/* Student Name List */}
      <div className="container mt-4">
        <h2>Student Names</h2>

        <div className="text-center">
          {studentList.map((name, index) => (
            <button
              className="btn btn-primary mx-2"
              key={index}
              onClick={() =>
                alert("Hello " + name + "! Welcome to our website.")
              }
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <hr />

      {/* Employee Name List */}
      <div className="container mt-4">
        <h2>Employee Names</h2>

        <div className="text-center">
          {employeeList.map((name, index) => (
            <button
              className="btn btn-success mx-2"
              key={index}
              onClick={() =>
                alert("Hello " + name + "! Welcome to our Company.")
              }
            >
              {name}
            </button>
          ))}
        </div>
      </div>

        {/* Passing Null Props */}
      <div className="container mt-4">
        <h2>Passing Null Props</h2>

        <PassingNUllprops name="Pratik" />
        <PassingNUllprops name="name not null" />
      </div>

      <hr />

    </>
  );
}

export default App;