import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [isLogin, setLogin] = useState(false);
  const [input, setInput] = useState("");

  //   useEffect(()=>{
  //     setCount(count + 5)

  //   },[])

  const handleInput = (e) => {
    setInput(e.target.value);
    console.log(e.target.value);
  };

  let data = [
    {
      name: "user1",
      age: 44,
      city: "Mohali",
    },
    {
      name: "user2",
      age: 34,
      city: "uk",
    },
    {
      name: "user3",
      age: 23,
      city: "chd",
    },
    {
      name: "user4",
      age: 32,
      city: "panchkula",
    },
    {
      name: "user5",
      age: 13,
      city: "ludhiana",
    },
  ];

  const handleLogout = () => {
    setLogin(false);
  };

  const className = isLogin ? "active" : "";

  const date = new Date;

  

  return (
    <>
      <div>
        <h3>Counter</h3>

        <button
          onClick={() => {

            setCount(count+1)
            // setCount(prevCount => prevCount + 1);
            // setCount(prevCount => prevCount + 1);
            // setCount(prevCount => prevCount + 1);
            // setCount(prevCount => prevCount + 1);
            
          }}
        >
          Add
        </button>
        <h3>Current count is {count}</h3>
        <button
          onClick={() => {
            setCount(count > 0 ? count - 1 : 0);
          }}
        >
          Subtract
        </button>
      </div>

      <div>
        {data.map((ele, key) => {
          return (
            <div key={key}>
              {ele.name === "user1" ? (
                <h2 className="bgClr">{(ele.name = "hero")}</h2>
              ) : (
                <h2 className="textClr">{ele.name}</h2>
              )}
              <h3>{ele.age}</h3>
              <h3>{ele.city}</h3>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => {
          setLogin(true);
        }}
        className={className}
      >
        Login
      </button>

      {isLogin ? <h2>Welcome</h2> : <h3>login again</h3>}

      <button onClick={handleLogout}>logout</button>

      <input
        type="text"
        placeholder="enter "
        value={input}
        onChange={(e) => handleInput(e)}
      />

      <h2>{input}</h2>
    </>
  );
};

export default Counter;
