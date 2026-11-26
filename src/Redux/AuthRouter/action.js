import { LoginSuccess, LogoutUpdate } from "./actionTypes";
import { clearDemoSession, demoAccount, saveDemoSession } from "./demoSession";

export const loginDemo = (email, password) => (dispatch) => {
  const account = demoAccount(email, password);
  if (!account) return "E-posta adresi veya şifre hatalı. Bilgilerinizi kontrol edip tekrar deneyin.";

  try {
    const profile = saveDemoSession(account);
    dispatch({ type: LoginSuccess, payload: profile });
    return "";
  } catch {
    return "Oturum açılamadı. Tarayıcınızın site depolama ayarlarını kontrol edin.";
  }
};

export const logoutFunction = (dispatch) => {
  try {
    clearDemoSession();
  } finally {
    dispatch({ type: LogoutUpdate });
  }
};
