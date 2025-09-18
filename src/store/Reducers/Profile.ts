import { createStore } from "redux";

const initState = {
  id: 1,
  userName: "Nguyễn Văn Nam",
  gender: "Nam",
  dateBirth: "20/03/2023",
  address: "Thanh Xuân, Hà Nội",
};

export type UserState = typeof initState;

type Action = {
  type: string;
  payload?: Partial<UserState>;
};

function userReducer(state: UserState = initState, action: Action): UserState {
  switch (action.type) {
    case "UPDATE_USER":
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
}

export const store = createStore(userReducer);
