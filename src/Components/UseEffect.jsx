import { useEffect, useState } from "react";


const UseEffect = ()=>{
    
  const [details, setDetails] = useState([]);
  
    const showProducts = async () => {
      const ref = await fetch("https://dummyjson.com/products");
      const userdata = await ref.json();
      setDetails(userdata.products);
    };
  
    useEffect(() => {
      showProducts();
    }, []);
  
    return (
      <>
        <div className="min-h-screen bg-gray-100 p-6">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Product List
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {details.map((e) => (
              <div
                key={e.id}
                className="bg-white rounded-xl shadow-md p-6 "
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {e.title}
                </h2>
  
                <p className="text-gray-600 mb-1">
                  <span className="font-medium">ID:</span> {e.id}
                </p>
  
                <p className="text-gray-600 mb-1">
                  <span className="font-medium">Price:</span> ₹{e.price}
                </p>
  
                <p className="text-gray-600 mb-1">
                  <span className="font-medium">Stock:</span> {e.stock}
                </p>
  
                <p className=" font-semibold mt-2">
                  Discount: {e.discountPercentage}%
                </p>
  
                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg ">
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>

        
      </>
    );
  };    




export default UseEffect ;