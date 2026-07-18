import React  from "react";
import LightModeButton from "../../assets/website/LightMode.png";
import DarkModeButton from "../../assets/website/DarkMode.png";

const DarkMode = () => {
  const [theme , setTheme] = React.useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme"):"light"
  );
  console.log(theme)

  const element = document.documentElement

  React.useEffect(()=>{
    if(theme === "dark"){
      element.classList.add("dark")
      localStorage.setItem("theme","dark");

    }
    else{
      
      element.classList.remove("dark")
      localStorage.setItem("theme","light");
      
    }
  },[theme])

  const toggleTheme = () => {
  console.log("clicked");
  setTheme(theme === "light" ? "dark" : "light");
};
  
  return (
    <div className="relative">
      <img
  src={theme === "light" ? LightModeButton : DarkModeButton}
  alt="theme toggle"
  className="w-14  cursor-pointer drop-shadow-lg hover:drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300"
  onClick={toggleTheme}
/>
   
     
    </div>
  );
};

export default DarkMode;
