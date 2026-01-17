import React, { useRef, useState, useEffect } from "react";


export default function VideoCall({ onClose }) {
  const localVideoRef = useRef();
  const [stream, setStream] = useState(null);
  const [isVideoOn, setIsVideoOn] = useState(true);

  // Mulai webcam saat modal terbuka
  useEffect(() => {
    async function startVideo() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false, // audio optional, bisa diaktifkan
        });
        localVideoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
      } catch (err) {
        console.error("Tidak bisa akses webcam:", err);
      }
    }

    startVideo();

    // Bersihkan stream saat tutup modal
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  // Toggle video
  function toggleVideo() {
    if (!stream) return;
    stream.getVideoTracks().forEach((track) => {
      track.enabled = !track.enabled;
      setIsVideoOn(track.enabled);
    });
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>Video Call Simulasi</h3>
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          style={styles.video}
        />
        <div style={styles.controls}>
          <button style={styles.btn} onClick={toggleVideo}>
            {isVideoOn ? "Matikan Video" : "Hidupkan Video"}
          </button>
          <button style={{ ...styles.btn, background: "#c0392b" }} onClick={onClose}>
            Tutup
          </button>
        </div>
        <p style={{ fontSize: 12, color: "#555" }}>
          Simulasi lokal: video hanya muncul di browser Anda.
        </p>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  modal: {
    background: "white",
    borderRadius: 18,
    padding: 20,
    width: 300,
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  video: {
    width: "100%",
    borderRadius: 14,
    marginTop: 12,
    background: "#000",
  },
  controls: {
    display: "flex",
    gap: 10,
    marginTop: 12,
  },
  btn: {
    padding: "6px 12px",
    borderRadius: 12,
    border: "none",
    background: "#2f5f45",
    color: "white",
    cursor: "pointer",
    fontSize: 12,
  },
};
