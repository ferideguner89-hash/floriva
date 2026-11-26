import { LoginSuccess, LogoutUpdate } from "./actionTypes";

export function authState(account = null) {
  return { isAuth: account !== null, loginUser: account ?? {} };
}

export function reducer(state = authState(), { type, payload }) {
  switch (type) {
    case LoginSuccess:
      return authState(payload);
    case LogoutUpdate:
      return authState();
    default:
      return state;
  }
}
