import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { demoHesapYolu } from "../Redux/AuthRouter/demoSession";
import { etkinDemoHesabi } from "../Redux/AuthRouter/reducer";

export default function PrivateRoute({ children, role }) {
  const hesap = useSelector(etkinDemoHesabi);

  if (!hesap) return <Navigate to="/loginPage" replace />;
  if (!role || hesap.role === role) return children;
  return <Navigate to={demoHesapYolu(hesap)} replace />;
}
