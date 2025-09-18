import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";

export default function Counter() {
  const counter = useSelector((state: RootState) => state.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Counter: {counter}</h2>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>- Giảm</button>
      <button
        onClick={() => dispatch({ type: "INCREMENT" })}
        style={{ marginLeft: "10px" }}
      >
        + Tăng
      </button>
    </div>
  );
}
