import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { checkPassword } from "../utils/password";

export default function Login() {
  const [type, setType] = useState("personal");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isPersonal = type === "personal";

  function handleLogin() {
    if (!id || !password) {
      setError("Semua field wajib diisi");
      return;
    }

    const res = checkPassword(password);
    if (!res.valid) {
      setError("Password belum memenuhi standar keamanan");
      return;
    }

    setError("");
    setStep(2);
  }

  function verifyOTP() {
    if (otp !== "123456") {
      setError("OTP salah (gunakan: 123456)");
      return;
    }
    if (captcha.toLowerCase() !== "aman") {
      setError("Captcha salah (ketik: aman)");
      return;
    }

    document.body.style.transition = "0.3s ease";
    document.body.style.opacity = "0";

    setTimeout(() => {
      navigate("/dashboard", {
        state: { loginType: type },
      });
      document.body.style.opacity = "1";
    }, 250);
  }

  return (
    <div style={styles.body}>
      <div style={styles.card}>
        <h1 style={styles.title}>Care Connect</h1>
        <p style={styles.subtitle}>Secure Access Portal</p>

        {/* TOGGLE MODE */}
        <div style={styles.toggleWrap}>
          <button
            style={isPersonal ? styles.toggleActive : styles.toggle}
            onClick={() => setType("personal")}
          >
            🧍 Pribadi
          </button>
          <button
            style={!isPersonal ? styles.toggleActiveAlt : styles.toggleAlt}
            onClick={() => setType("family")}
          >
            👨‍👩‍👧 Keluarga
          </button>
        </div>

        {step === 1 && (
          <>
            <div style={styles.field}>
              <label>{isPersonal ? "Nomor KTP" : "Nomor KK"}</label>
              <input
                placeholder={
                  isPersonal
                    ? "Masukkan Nomor KTP"
                    : "Masukkan Nomor KK"
                }
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>

            <div style={styles.field}>
              <label>Password</label>
              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  const res = checkPassword(e.target.value);
                  setError(res.valid ? "" : res.errors[0]);
                }}
              />

              <div style={styles.strength}>
                Keamanan:{" "}
                <strong>
                  {checkPassword(password).valid
                    ? "Aman"
                    : "Belum Aman"}
                </strong>
              </div>
            </div>

            {error && <div style={styles.error}>{error}</div>}

            <button style={styles.submit} onClick={handleLogin}>
              Lanjut Verifikasi
            </button>

            <Link to="/register" style={styles.link}>
              Belum punya akun? Daftar
            </Link>
          </>
        )}

        {step === 2 && (
          <>
            <h3 style={styles.verifyTitle}>Verifikasi Keamanan</h3>

            <div style={styles.field}>
              <label>OTP</label>
              <input
                placeholder="Masukkan 123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>

            <div style={styles.field}>
              <label>Captcha</label>
              <input
                placeholder="Ketik: aman"
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
              />
            </div>

            {error && <div style={styles.error}>{error}</div>}

            <button style={styles.submitAlt} onClick={verifyOTP}>
              Verifikasi & Masuk
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  body: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  },
  card: {
    background: "white",
    padding: 40,
    borderRadius: 20,
    width: 420,
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
    animation: "fadeIn 0.4s ease",
  },
  title: {
    textAlign: "center",
    marginBottom: 5,
  },
  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: 25,
  },
  toggleWrap: {
    display: "flex",
    gap: 10,
    marginBottom: 25,
  },
  toggle: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    border: "2px solid #2f5f45",
    background: "transparent",
    cursor: "pointer",
    fontWeight: "bold",
  },
  toggleActive: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    background: "#2f5f45",
    color: "white",
    border: "none",
    fontWeight: "bold",
  },
  toggleAlt: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    border: "2px solid #2f5f45",
    background: "transparent",
    cursor: "pointer",
    fontWeight: "bold",
  },
  toggleActiveAlt: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    background: "#1e4f91",
    color: "white",
    border: "none",
    fontWeight: "bold",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginBottom: 18,
  },
  strength: {
    fontSize: 12,
    color: "#555",
  },
  submit: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "none",
    background: "#2f5f45",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: 10,
  },
  submitAlt: {
    width: "100%",
    padding: 14,
    borderRadius: 14,
    border: "none",
    background: "#1e4f91",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: 10,
  },
  link: {
    display: "block",
    textAlign: "center",
    marginTop: 18,
    color: "#2f5f45",
    textDecoration: "none",
    fontWeight: "bold",
  },
  verifyTitle: {
    textAlign: "center",
    marginBottom: 20,
  },
  error: {
    color: "#c0392b",
    fontSize: 13,
    textAlign: "center",
    marginBottom: 10,
  },
};
