"use client";
import React from "react";

const styles={ 
    Overlay : {
  position: "fixed",
  inset: 0,
  background: 'rgba(0, 0, 0, 0.4)',
  zIndex: 9999,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  paddingTop: '60px',
},

 ModalBox :{
  background: '#ffffff',
  borderRadius: '8px',
  padding: '20px 25px',
  width: '360px',
  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
  textAlign: 'center',
  position: 'relative',
},

 Title : {
  fontSize: '18px',
  fontWeight: 600,
  color: "#222",
  marginBottom: '10px',
},

 Message : {
  color: '#555',
  fontSize: '15px',
  marginBottom: '18px',
},

 Bold : {
  fontWeight: 700,
  color:'#d32f2f',
},

 ButtonGroup :{
  display: 'flex',
  justifyContent: 'center',
  gap: '15px',
},

 Button : {
  padding: '8px 16px',
  fontSize: '14px',
  borderRadius: '6px',
  border: 'none',
  cursor: 'pointer',
  color: '#fff',
  backgroundColor:"#007bff",
}
}

export const IdleLogoutModal = ({ secondsLeft, onStayLoggedIn, onLogout }) => {
  return (
    <div style={styles.Overlay}>
      <div style={styles.ModalBox}>
        <div style={styles.Title}>You’re about to be logged out</div>
        <div style={styles.Message}>
          You’ve been inactive. You’ll be logged out in{" "}
          <div style={styles.Bold}>{secondsLeft}</div> seconds.
        </div>
        <div style={styles.ButtonGroup}>
          <button  style={styles.Button}  onClick={onStayLoggedIn}>
            Stay Logged In
          </button>
          <button style={styles.Button}  onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
