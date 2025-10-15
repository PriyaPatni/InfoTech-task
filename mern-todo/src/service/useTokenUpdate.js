"use client";

import { useContext, useEffect, useRef, useState, useCallback } from "react";
import { AppContext } from "./helper/AppContext";
import { refreshAPI } from "./apiEndpoint";
import { uselogin } from "./useLogin";

export const useTokenUpdate = () => {
  const { store } = useContext(AppContext);
  const { logout } = uselogin();

  const token = store?.login?.accessToken;
  const refreshToken = store?.login?.refreshToken;

  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);
  const countdownRef = useRef(null);

  const MAX_IDLE_TIME = Number(process.env.NEXT_PUBLIC_IDLE_MINUTES) * 60 * 1000  || (10*60*1000);  // 10 mins
  const WARNING_TIME = Number(process.env.NEXT_PUBLIC_LOGOUT_WARNING_MINUTES) * 60 * 1000 || (60 * 1000); // 1 min

  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(10);

  const startCountdown = () => {
    setShowModal(true);
    setCountdown( Number(process.env.NEXT_PUBLIC_LOGOUT_WARNING_MINUTES) * 60);
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);
           setShowModal(false);
          logout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resetTimer = () => {
        if(timeoutRef.current){
            clearTimeout(timeoutRef.current)
        }
    if (token) {
      timeoutRef.current = setTimeout(startCountdown, MAX_IDLE_TIME - WARNING_TIME);
    }
  };


  useEffect(() => {
    document.addEventListener("mousemove", resetTimer);
    document.addEventListener("keydown", resetTimer);
if (token) resetTimer();
    return () => {
       clearInterval();
      document.removeEventListener("mousemove", resetTimer);
      document.removeEventListener("keydown", resetTimer);
    };
  }, [resetTimer]);



  const handleStayLoggedIn = useCallback(() => {
    clearInterval(countdownRef.current);
    setShowModal(false);
    resetTimer();
  }, [resetTimer]);

  const handleLogoutNow = useCallback(() => {
    clearInterval(countdownRef.current);
    setShowModal(false);
    logout();
  }, [logout]);

  return {
    resetTimer,
    showModal,
    countdown,
    handleStayLoggedIn,
    handleLogoutNow,
  };
};
