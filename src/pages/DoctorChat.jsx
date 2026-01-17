import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function DoctorChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef();
  const [doctorName, setDoctorName] = useState("");
  const doctor = sessionStorage.getItem("doctorName") || "Dokter";
  console.log("Doctor:", sessionStorage.getItem("doctorName"));

  useEffect(() => {
    setMessages([
      {
        from: "doctor",
        text: `Halo, saya ${doctor}. Silakan ceritakan keluhan Anda 👨‍⚕️`,
      },
    ]);
  }, [doctor]);
  useEffect(() => {
  const name = sessionStorage.getItem("doctorName");
  if (name) {
    setDoctorName(name);
  }
}, []);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage() {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const replies = [
        "Baik, saya mengerti keluhan Anda.",
        "Sudah berapa lama gejala ini muncul?",
        "Apakah disertai demam atau nyeri?",
        "Saya sarankan istirahat dan minum air putih yang cukup.",
        "Jika kondisi memburuk, silakan kunjungi rumah sakit terdekat.",
      ];

      const reply =
        replies[Math.floor(Math.random() * replies.length)];

      setMessages((prev) => [
        ...prev,
        { from: "doctor", text: reply },
      ]);
    }, 1000);
  }

  return (
    <div style={styles.body}>
      <div style={styles.app}>
        {/* HEADER */}
        <header style={styles.header}>
          <button style={styles.back} onClick={() => navigate("/dashboard")}>
            ←
          </button>
          <div>
            <strong>{doctor}</strong>
            <p style={{ fontSize: 11 }}>Online • Rumah Sakit Mitra</p>
          </div>
        </header>

        {/* CHAT AREA */}
        <div style={styles.chatArea}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.bubble,
                alignSelf:
                  msg.from === "user" ? "flex-end" : "flex-start",
                background:
                  msg.from === "user" ? "#6fa47c" : "#eaeaea",
                color: msg.from === "user" ? "white" : "black",
              }}
            >
              {msg.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* INPUT */}
        <div style={styles.inputBar}>
          <input
            style={styles.input}
            placeholder="Tulis pesan..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button style={styles.send} onClick={sendMessage}>
            Kirim
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  body: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  app: {
    width: 380,
    maxWidth: "100%",
    height: "95vh",
    background: "#f5f7fa",
    borderRadius: 28,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "linear-gradient(135deg, #2f5f45, #6fa47c)",
    color: "white",
    padding: 14,
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  back: {
    background: "white",
    border: "none",
    borderRadius: 10,
    padding: "4px 10px",
    cursor: "pointer",
  },
  chatArea: {
    flex: 1,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    overflowY: "auto",
  },
  bubble: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 16,
    fontSize: 13,
  },
  inputBar: {
    display: "flex",
    padding: 10,
    background: "white",
  },
  input: {
    flex: 1,
    border: "none",
    borderRadius: 12,
    padding: 10,
    background: "#eee",
    outline: "none",
  },
  send: {
    marginLeft: 8,
    border: "none",
    borderRadius: 12,
    background: "#2f5f45",
    color: "white",
    padding: "8px 16px",
    cursor: "pointer",
  },
};
