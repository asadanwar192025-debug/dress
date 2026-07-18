import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Product from "./components/Product/Products";

import AOS from "aos";
import "aos/dist/aos.css";
import TopProduct from "./components/TopProduct/TopProduct";
import Banner from "./components/Banner/Banner"
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonial from "./components/Testimonial/Testimonial";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";

const App = () => {
  const [orderPopup , setOrderPopup] = React.useState(false);

  const handleOrderPopup = ()=>{
    setOrderPopup(!orderPopup)
  }
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
      once: false,
    });
  }, []); // <-- ye zaroor lagao

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Navbar handleOrderPopup={handleOrderPopup}/>
      <div className="pt-8">
           <Hero  />
      <Product />
      <TopProduct/>
      <Banner/>
      <Subscribe/>
      <Product/>
      <Testimonial/>
      <Footer/>
      <Popup orderPopup={orderPopup}  setOrderPopup={setOrderPopup}/>
      </div>
     
   
    </div>
  );
};

export default App;
