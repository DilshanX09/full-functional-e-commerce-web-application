import React, { useState } from "react";
import LoginScreen from "./auth-models/Login.screen";
import RegisterScreen from "./auth-models/Register.screen";
import { useNavigate } from "react-router-dom";
import { isAuthorize } from "../util/Authorize.util";

const AuthenticationView = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<"login" | "register">("login");

  React.useEffect(() => {
    if (isAuthorize()) navigate("/");
  }, [navigate]);

  if (!isAuthorize()) {
    return view === "login" ? (
      <LoginScreen changeView={setView} />
    ) : (
      <RegisterScreen changeView={setView} />
    );
  }
};

export default AuthenticationView;
