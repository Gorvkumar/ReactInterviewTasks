import React, { useState, useEffect } from "react";
import Counter from "./components/Counter";
import "./App.css";
import { Route, Router, Routes } from "react-router-dom";
import Users from "./components/Users";
import Cart from "./components/Cart";
import Debounce from "./components/Debounce";


const App = () => {
 

   const [input, setInput] = useState("")
   const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < input.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + input[index]);
        setIndex(prev => prev + 1);
      }, 100); // typing speed (ms)

      return () => clearTimeout(timer);
    }
  }, [index,input]);

  const handleChange = (e) => {
    const value = e.target.value;

    setInput(value);
    setDisplayedText("");  // reset animation
    setIndex(0);
  };
   

  return (
    <>
      {/* <div>
        <Routes>
          <Route path="/" element={<Debounce/>} />
          <Route path="/users" element={<Users />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div> */}

      <h3>Input Task </h3>
      

      <input type="text" placeholder="enter text" value={input} onChange={handleChange}/>

      <h3>{displayedText}</h3>


    </>
  );
};

export default App;
