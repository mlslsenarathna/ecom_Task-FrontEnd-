import React from "react";
import Card from "../Components/Card.jsx";  
import Navbar from "../Components/Navbar.jsx";


function HomePage({onAddToCart}) {
  return (
    <>
    <Navbar/>
   <div>
       <div className="container mt-4">
          
             <div className='row'>
            <div className='col-md-12'> 
                <Card onAddToCart={onAddToCart} />
            </div>
        </div>
        </div>
    </div>
    </>
    
   
  );
}
export default HomePage;