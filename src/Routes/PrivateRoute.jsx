import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom';


export default function PrivateRoute({ children, role }) {
  const { isAuth, loginUser } = useSelector((state) => state.AuthReducer);

  if (!isAuth) return <Navigate to="/loginPage" replace />;
  if (role && loginUser.role !== role) return <Navigate to={loginUser.role === "admin" ? "/admin" : "/user"} replace />;
  return children;
}
