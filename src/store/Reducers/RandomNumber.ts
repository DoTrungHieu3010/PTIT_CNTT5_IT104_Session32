import { createStore } from "redux";

export type RandomState = number[];

const initialState: RandomState = [];

type Action = { type: "ADD_RANDOM"; payload: number };

function randomReducer(state = initialState, action: Action): RandomState {
  switch (action.type) {
    case "ADD_RANDOM":
      return [...state, action.payload];
    default:
      return state;
  }
}

export const store = createStore(randomReducer);

export type RootState = ReturnType<typeof store.getState>;
