import { demoOturumuDegisti } from "./actionTypes";

export function authState(account = null) {
  return { isAuth: account !== null, loginUser: account ?? {} };
}

export function reducer(state = authState(), { type, payload }) {
  return type === demoOturumuDegisti ? authState(payload) : state;
}

export function etkinDemoHesabi({ AuthReducer }) {
  return AuthReducer.isAuth ? AuthReducer.loginUser : null;
}
