import React, { useEffect } from "react";

export default function Notification({ title, message, onClose }) {
  useEffect(() => {
    const sound = new Audio("/sounds/care-connect.mp3");
    sound.volume = 0.6;
    sound.play().catch(() => {
      // autoplay restriction → aman diabaikan
    });
  }, []);

  return (
    <div style={styles.overlay}>
      <div style={styles.box}>
        <h4>🔔 {title}</h4>
        <p>{message}</p>
        <button style={styles.btn} onClick={onClose}>
          Oke
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  box: {
    width: 280,
    background: "#fff",
    borderRadius: 18,
    padding: 20,
    textAlign: "center",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
  },
  btn: {
    marginTop: 12,
    border: "none",
    borderRadius: 12,
    padding: "8px 16px",
    background: "#2f5f45",
    color: "white",
    cursor: "pointer",
  },
};
