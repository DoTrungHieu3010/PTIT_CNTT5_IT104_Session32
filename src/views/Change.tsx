import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { CHANGE_COMPANY } from "../redux/store";

export default function ChangeState() {
  const dispatch = useDispatch();
  const company = useSelector((state: any) => state.company);

  const handleChange = () => {
    dispatch({ type: CHANGE_COMPANY });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>{company}</h2>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
}
