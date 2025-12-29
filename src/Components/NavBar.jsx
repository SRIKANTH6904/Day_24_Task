import { Link } from "react-router-dom"

const NavBar = () => {
  return (
      <>
    <div className="bg-gray-800 p-4 flex justify-between items-center">

     <div className="text-white text-3xl ">
      Logo  
    </div>

    <div className="flex gap-5 text-white ">  
         <Link to="">UseEffect</Link>        
         <Link to="timer">Timer</Link>        
         <Link to="formhandling">Formhandling</Link>        
    
    </div>

    </div>
      </> 
      
    )
}

export default NavBar
