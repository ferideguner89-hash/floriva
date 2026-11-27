import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useSearchParams } from "react-router-dom";
import { loginDemo } from "../../Redux/AuthRouter/action";
import { demoHesapYolu } from "../../Redux/AuthRouter/demoSession";
import { etkinDemoHesabi } from "../../Redux/AuthRouter/reducer";
import bitki from "./img/home.png";
import "./Giris.css";

export default function Giris() {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const timer = useRef(null);
  const dispatch = useDispatch();
  const hesap = useSelector(etkinDemoHesabi);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (hesap) {
    const hedef = hesap.role === "user" && searchParams.get("next") === "checkout"
      ? "/payment?ziyaretci=1" : demoHesapYolu(hesap);
    return <Navigate to={hedef} replace />;
  }

  function handleLogin(event) {
    event.preventDefault();
    if (loading) return;
    if (!email.trim() || !password) {
      setError("E-posta adresinizi ve şifrenizi girin.");
      return;
    }
    if (event.currentTarget.elements.email.validity.typeMismatch) {
      setError("Geçerli bir e-posta adresi girin.");
      return;
    }

    setError("");
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setError(dispatch(loginDemo(email, password)));
      setLoading(false);
    }, 250);
  }

  return (
    <main className="container floriva-login text-start">
      <div className="floriva-login__layout">
        <section className="floriva-login__welcome" aria-labelledby="floriva-welcome">
          <h1 id="floriva-welcome">Floriva'ya Hoş Geldiniz</h1>
          <p>Çiçeklerin ve bitkilerin dünyasını keşfedin.</p>
          <img src={bitki} width="1000" height="1000" alt="Taş saksıda yeşil sukulent" />
        </section>
        <section className="floriva-login__panel" aria-labelledby="floriva-login-title">
          <h2 id="floriva-login-title">Giriş Yap</h2>
          <p>Hesabınıza giriş yaparak siparişlerinizi takip edebilirsiniz.</p>
          <form onSubmit={handleLogin} noValidate aria-busy={loading}>
            <label htmlFor="floriva-email">E-posta</label>
            <input id="floriva-email" name="email" type="email" placeholder="E-posta adresiniz"
              autoComplete="username" value={email} required disabled={loading}
              onChange={(event) => { setEmail(event.target.value); setError(""); }} />
            <label htmlFor="floriva-password">Şifre</label>
            <div className="floriva-login__password">
              <input id="floriva-password" name="password" type={passwordVisible ? "text" : "password"}
                placeholder="Şifreniz" autoComplete="current-password" value={password} required disabled={loading}
                onChange={(event) => { setPassword(event.target.value); setError(""); }} />
              <button type="button" aria-controls="floriva-password"
                aria-label={passwordVisible ? "Şifreyi gizle" : "Şifreyi göster"}
                onClick={() => setPasswordVisible((visible) => !visible)}>
                <i className={passwordVisible ? "ri-eye-off-line" : "ri-eye-line"} aria-hidden="true" />
                {passwordVisible ? "Gizle" : "Göster"}
              </button>
            </div>
            {error && <p className="floriva-login__error" role="alert">{error}</p>}
            <button type="submit" className="button border-0 floriva-login__submit" disabled={loading}>
              {loading ? "Giriş yapılıyor…" : "Giriş Yap"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
