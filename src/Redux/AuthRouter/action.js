import { demoOturumuDegisti } from "./actionTypes";
import { clearDemoSession, demoAccount, saveDemoSession } from "./demoSession";

export const loginDemo = (email, password) => (dispatch) => {
  const account = demoAccount(email, password);
  if (!account) return "E-posta adresi veya şifre hatalı. Bilgilerinizi kontrol edip tekrar deneyin.";

  try {
    const profile = saveDemoSession(account);
    dispatch({ type: demoOturumuDegisti, payload: profile });
    return "";
  } catch {
    return "Oturum açılamadı. Tarayıcınızın site depolama ayarlarını kontrol edin.";
  }
};

export const demoOturumunuKapat = () => (dispatch) => {
  try {
    clearDemoSession();
  } finally {
    dispatch({ type: demoOturumuDegisti, payload: null });
  }
};
