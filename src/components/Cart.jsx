import React, { useState, useEffect, useMemo, useReducer } from "react";

const product = [
  {
    id: 1,
    name: "Headphones",
    price: 1500,
  },
  {
    id: 2,
    name: "Mobile",
    price: 15000,
  },
  {
    id: 3,
    name: "tshirt",
    price: 300,
  },
];

// Reducer
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);

    case "RESET":
      return [];

    default:
      return state;
  }
};

export default function Cart() {
  const [quantity, setQuantity] = useState(1);
  const [cart, dispatch] = useReducer(cartReducer, []);

  // Persist cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Calculate total price
  const totalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.price, 0);
  }, [cart]);

  return (
    <div style={{ padding: "20px" }}>
      {product.map((element, key) => {
        return (
            <>
          <div key={element.id}>
            <h2>{element.name}</h2>
            <h4>{element.price}</h4>
            
          </div>
           <button onClick={() => 
      dispatch({ 
        type: "ADD", 
        payload: { ...element, price: element.price * quantity, cartId: Date.now() } 
      })
    }>
      Add {quantity} to Cart
    </button>
          </>
          
        );
        
      })}

      <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
      <span style={{ margin: "0 10px" }}>{quantity}</span>
      <button onClick={() => setQuantity((q) => q + 1)}>+</button>

      <br />
      <br />

     

      <button onClick={() => dispatch({ type: "RESET" })}>Clear Cart</button>

      <hr />

      <h3>Cart Items: {cart.length}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
}
