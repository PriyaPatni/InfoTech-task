import { IdleLogoutModal } from "@/component/ModalPopup";
import { useTokenUpdate } from "./useTokenUpdate";
import { useEffect } from "react";


export default function TokenManager() {
  const {
    showModal,
    countdown,
    handleStayLoggedIn,
    handleLogoutNow,
    resetTimer
  } = useTokenUpdate();

  return (
    <>
      {showModal && (
        <IdleLogoutModal
          secondsLeft={countdown}
          onStayLoggedIn={handleStayLoggedIn}
          onLogout={handleLogoutNow}
        />
      )}
    </>
  );
}
