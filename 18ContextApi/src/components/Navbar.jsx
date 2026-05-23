import { useContext } from "react";
import { ThemeDataContext } from "../context/ThemeContext";


const Navbar = () => {

    const [theme,setTheme] =  useContext(ThemeDataContext)
  return (
    <div className='nav' style={{display:"flex",justifyContent:"space-between"}}>Navbar-{theme}
    <button onClick={()=>{
        setTheme('light')
    }} style={{backgroundColor:"gray",width:"70px"}}></button>
    </div>
  );
};

export default Navbar;