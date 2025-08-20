import axios from "axios";
import { useState } from "react";

const useAuth = () => {
    const getToken = () => {
    const token = localStorage.getItem("AuthTokens");
    return token ? JSON.parse(token) : null;
  };

  const [authTokens, setAuthTokens] = useState(getToken());

  const loginUser = async (userData) => {
    try {
      const response = await axios.post(
      "https://peady.vercel.app/auth/jwt/create/",userData  );
    localStorage.setItem("AuthTokens", JSON.stringify(response.data));
    setAuthTokens(response.data);
    } catch(error) {
      console.log("Login ERROR", error.data?.response);
    }
  }
  return { loginUser, authTokens };
};

export default useAuth;