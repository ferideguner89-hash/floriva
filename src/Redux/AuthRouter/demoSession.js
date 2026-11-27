export const demoSessionKey = "floriva.demo-session.v1";

// Eğitim demosu için herkese açık, kurgusal giriş bilgileri.
export const demoAccounts = [
  { id: "demo-admin", role: "admin", name: "Floriva Yöneticisi", email: "yonetici@floriva.example", password: "FlorivaAdmin2026!" },
  { id: "demo-user", role: "user", name: "Floriva Kullanıcısı", email: "ziyaretci@floriva.example", password: "FlorivaKullanici2026!" },
];

export function demoAccount(email, password) {
  return demoAccounts.find((account) => account.email === email.trim().toLowerCase() && account.password === password);
}

function profile({ id, role, name, email }) {
  return { id, role, name, email };
}

export const yerelHesaplar = demoAccounts.map(profile);

function clearLegacySession() {
  try {
    window.localStorage.removeItem(demoSessionKey);
    window.localStorage.removeItem("token");
  } catch {
    // Kalıcı depolamaya erişilemiyorsa bu kayıtlar yine de oturum için okunmaz.
  }
}

export function readDemoSession() {
  clearLegacySession();
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(demoSessionKey));
    const account = demoAccounts.find(({ id, role }) => id === saved?.id && role === saved?.role);
    return account ? profile(account) : null;
  } catch {
    return null;
  }
}

export function saveDemoSession(account) {
  const { id, role } = account;
  clearLegacySession();
  window.sessionStorage.setItem(demoSessionKey, JSON.stringify({ id, role }));
  return profile(account);
}

export function clearDemoSession() {
  clearLegacySession();
  window.sessionStorage.removeItem(demoSessionKey);
}

export function demoHesapYolu(hesap) {
  return hesap.role === "admin" ? "/admin" : "/user";
}
