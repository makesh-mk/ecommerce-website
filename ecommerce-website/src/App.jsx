import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Product from "./Pages/Product";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Footer from "./components/footer";
import Loading from "./components/Loading";
import Formbox from "./components/Formbox";
import Applyorder from "./components/Applyorder";
import { Routes, Route } from "react-router-dom";
import "./App.css";

// --------------------Images Section----------------------//

import walperfume from "./assets/bg-perfume.jpg";


import { useState,useEffect } from "react";

function App() {
     const [loading,setLoading]=useState(true);
   
       const [searchtext, setSearchtext] = useState("");

     const [showform, setShowform] = useState(false);
     useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); 

    return () => clearTimeout(timer);
  }, []);

  return (
  
    <div>
       {loading?(<Loading/>):(
        <>
      <Navbar setShowform={setShowform} searchtext={searchtext} setSearchtext={setSearchtext}/>
       {showform && <Formbox setShowform={setShowform}/>}
      <Routes>
        <Route path="/"        element={<Home walimage={walperfume}/>} />
        <Route path="/Product" element={<Product searchtext={searchtext} />} />
        <Route path="/Order" element={<Applyorder/>}/>
        <Route path="/About"   element={<About  />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Footer /> </>  )}
    </div>
  )
}

export default App;
