import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import doctors from "../data/doctors";

export default function ChatBot() {
  const navigate = useNavigate();
  const bottomRef = useRef();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [context, setContext] = useState({
  keluhan: null,
  durasi: null,
  gejala: [],
  tingkat: null,
});


  // ===== INIT =====
  useEffect(() => {
    setMessages([
      {
        from: "bot",
        text:
          "Halo 👋 saya CareBot 🤖\nSaya akan membantu mengevaluasi keluhan Anda.\n(Bukan pengganti dokter)",
      },
    ]);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ===== BOT LOGIC =====
  function botReply(text) {
  const info = extractInfo(text);
  let updated = { ...context };

  if (!context.keluhan && info.keluhan) {
    updated.keluhan = info.keluhan;
    setContext(updated);
    return `Baik, keluhan utama ${info.keluhan}. Sejak kapan dirasakan?`;
  }

  if (!context.durasi && /\d+/.test(text)) {
    updated.durasi = text;
    setContext(updated);
    return `Oke, ${text}. Ada keluhan lain seperti lemas, mual, atau batuk?`;
  }

  if (info.gejala.length) {
    updated.gejala = [...new Set([...context.gejala, ...info.gejala])];
    setContext(updated);
    return `Saya catat gejala: ${updated.gejala.join(", ")}. Tingkat keluhannya ringan, sedang, atau berat?`;
  }

  if (!context.tingkat && info.tingkat) {
    updated.tingkat = info.tingkat;
    setContext(updated);

    if (info.tingkat === "berat") {
      redirectToDoctor();
      return `Baik, dari gejala yang Anda sampaikan (${updated.keluhan}, ${updated.gejala.join(
        ", "
      )}), saya sarankan konsultasi dengan dokter.`;
    }

    return `Keluhan Anda tergolong ringan. Perbanyak istirahat dan cairan. Jika memburuk, segera konsultasi dokter.`;
  }

  return "Boleh dijelaskan sedikit lagi keluhannya?";
}

function extractInfo(text) {
  const t = text.toLowerCase();

  return {
    keluhan:
      t.includes("demam")
        ? "demam"
        : t.includes("batuk")
        ? "batuk"
        : t.includes("pusing")
        ? "pusing"
        : null,

    tingkat:
      t.includes("parah") || t.includes("berat")
        ? "berat"
        : t.includes("ringan")
        ? "ringan"
        : null,

    gejala: [
      t.includes("lemas") && "lemas",
      t.includes("mual") && "mual",
      t.includes("pusing") && "pusing",
    ].filter(Boolean),
  };
}

  // ===== AUTO REDIRECT =====
  function redirectToDoctor() {
    const available = doctors.find((d) => d.online && !d.busy);

    if (available) {
      sessionStorage.setItem("doctorName", available.name);
      sessionStorage.setItem("doctorSpec", available.spec);
      sessionStorage.setItem("chatMode", "doctor");

      setTimeout(() => {
        navigate("/chat");
      }, 800);
    }
  }

  // ===== SEND MESSAGE =====
  function sendMessage() {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [...prev, { from: "user", text: userText }]);
    setInput("");

    setTimeout(() => {
      const reply = botReply(userText);
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
    }, 600);
  }

  // ===== UI =====
  return (
    <div style={styles.body}>
      <div style={styles.app}>
        <header style={styles.header}>
          <button onClick={() => navigate("/dashboard")}>←</button>
          <div>
            <b>CareBot</b>
            <p style={{ fontSize: 11 }}>🤖 Asisten Medis</p>
          </div>
        </header>

        <div style={styles.chat}>
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                ...styles.bubble,
                alignSelf: m.from === "user" ? "flex-end" : "flex-start",
                background: m.from === "user" ? "#6fa47c" : "#eaeaea",
                color: m.from === "user" ? "#fff" : "#000",
              }}
            >
              {m.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div style={styles.inputBar}>
          <input
            style={styles.input}
            placeholder="Tulis keluhan..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Kirim</button>
        </div>
      </div>
    </div>
  );
}

// ===== STYLE =====
const styles = {
  body: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  app: {
    width: 380,
    height: "95vh",
    background: "#f5f7fa",
    borderRadius: 28,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  header: {
    padding: 14,
    background: "linear-gradient(135deg,#2f5f45,#6fa47c)",
    color: "#fff",
    display: "flex",
    gap: 12,
    alignItems: "center",
  },
  chat: {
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
    background: "#fff",
  },
  input: {
    flex: 1,
    border: "none",
    borderRadius: 12,
    padding: 10,
    background: "#eee",
    outline: "none",
  },
};
