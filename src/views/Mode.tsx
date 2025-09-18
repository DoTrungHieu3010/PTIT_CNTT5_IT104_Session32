import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { TOGGLE_THEME } from "../redux/store";

export default function ThemeSwitcher() {
  const dispatch = useDispatch();
  const theme = useSelector((state: any) => state.theme);

  const handleChange = () => {
    dispatch({ type: TOGGLE_THEME });
  };

  return (
    <div
      style={{
        height: "100vh",
        textAlign: "center",
        paddingTop: "50px",
        backgroundColor: theme === "light" ? "#ffffff" : "#1e1e1e",
        color: theme === "light" ? "#000000" : "#ffffff",
        transition: "0.3s",
      }}
    >
      <h1>{theme === "light" ? "Light Mode" : "Dark Mode"}</h1>

      <label>
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={handleChange}
        />
        Dark Mode
      </label>
    </div>
  );
}
