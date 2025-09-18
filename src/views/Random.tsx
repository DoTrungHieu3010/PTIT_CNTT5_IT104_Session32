import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";

export default function RandomNumber() {
  const numbers = useSelector((state: RootState) => state);
  const dispatch = useDispatch();

  const handleGenerate = () => {
    const randomNum = Math.floor(Math.random() * 100); 
    dispatch({ type: "ADD_RANDOM", payload: randomNum });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>{JSON.stringify(numbers)}</h2>
      <button onClick={handleGenerate}>Generate Random Number</button>
    </div>
  );
}
