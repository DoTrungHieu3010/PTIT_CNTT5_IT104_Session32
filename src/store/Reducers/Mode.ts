import { createStore } from "redux";

const savedTheme = localStorage.getItem("theme");

const initialState = {
  theme: savedTheme ? savedTheme : "light", 
};

const TOGGLE_THEME = "TOGGLE_THEME";
const SET_THEME = "SET_THEME";

function themeReducer(state = initialState, action: any) {
  switch (action.type) {
    case TOGGLE_THEME:
      const newTheme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return { ...state, theme: newTheme };

    case SET_THEME:
      localStorage.setItem("theme", action.payload);
      return { ...state, theme: action.payload };

    default:
      return state;
  }
}

const store = createStore(themeReducer);

export default store;
export { TOGGLE_THEME, SET_THEME };
