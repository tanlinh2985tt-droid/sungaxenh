import { combineReducers } from "redux";
import balanceReducer from "./balance";
import gameKeno1PReducer from "./gameKeno1P";
import gameKeno3PReducer from "./gameKeno3P";
import gameKeno5PReducer from "./gameKeno5P";
import gameXocDia1PReducer from "./gameXocDia1P";


const reducers = combineReducers({
  balance: balanceReducer,
  gameKeno1P: gameKeno1PReducer,
  gameKeno3P: gameKeno3PReducer,
  gameKeno5P: gameKeno5PReducer,

  gameXocDia1P: gameXocDia1PReducer,
});

export default (state, action) => reducers(state, action);
