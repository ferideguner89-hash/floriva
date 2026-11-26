import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutFunction } from "../../Redux/AuthRouter/action";

export default function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="ms-4 text-white btn"
      style={{ backgroundColor: "rgb(62,101,83)" }}
      onClick={() => {
        dispatch(logoutFunction);
        navigate("/", { replace: true });
      }}
    >
      Çıkış Yap
    </button>
  );
}
