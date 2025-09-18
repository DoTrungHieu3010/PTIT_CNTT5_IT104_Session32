import { createStore } from "redux";

const initialState = {
  company: "Rikkei Academy",
};
const CHANGE_COMPANY = "CHANGE_COMPANY";

function companyReducer(state = initialState, action: any) {
  switch (action.type) {
    case CHANGE_COMPANY:
      return { ...state, company: "RikkeiSoft" };
    default:
      return state;
  }
}
const store = createStore(companyReducer);

export default store;
export { CHANGE_COMPANY };
