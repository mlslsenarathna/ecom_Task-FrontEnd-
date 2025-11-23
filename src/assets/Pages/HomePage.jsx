import React from "react";
import Card from "../Components/Card.jsx";  


function HomePage() {
  return (
    <>
   <div>
       <div className="container mt-4">
             <h2>Veiw Products</h2>
             <div className="row">
             <div className="col-md-12">
              <Card/>
          </div>
        </div>
        </div>
    </div>
    </>
    
   
  );
}
export default HomePage;