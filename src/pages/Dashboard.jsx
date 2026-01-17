import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DoctorList from "../components/DoctorList";
import DoctorDetail from "../components/DoctorDetail";
import Apotek from "../components/Apotek";
import VideoCall from "../components/VideoCall";
import PaymentQRIS from "../components/PaymentQRIS";
import Notification from "../components/Notification";
import doctors from "../data/doctors";

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const [doctorView, setDoctorView] = useState("list");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loginType, setLoginType] = useState("personal");
  const [fadeIn, setFadeIn] = useState(false);
  const [modal, setModal] = useState(null);
  const [openVideo, setOpenVideo] = useState(false);
  const [openPayment, setOpenPayment] = useState(false);
  const [apotekModal, setApotekModal] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [notif, setNotif] = useState(null);

  /* ================= INIT ================= */
  useEffect(() => {
    setFadeIn(true);
    const saved =
      location.state?.loginType || sessionStorage.getItem("loginType");

    if (saved) {
      setLoginType(saved);
      sessionStorage.setItem("loginType", saved);
    } else {
      navigate("/");
    }
  }, [location.state, navigate]);

  function logout() {
    sessionStorage.clear();
    navigate("/");
  }

  /* ================= AUTO CHAT ================= */
  function consultAuto() {
    const availableDoctor = doctors.find((d) => d.online && !d.busy);

    if (availableDoctor) {
      sessionStorage.setItem("doctorName", availableDoctor.name);
      sessionStorage.setItem("doctorSpec", availableDoctor.spec);
      sessionStorage.setItem("chatMode", "doctor");
      navigate("/chat");
    } else {
      sessionStorage.setItem("chatMode", "bot");
      navigate("/chat-bot");
    }
  }

  return (
    <div style={styles.body}>
      <div style={{ ...styles.app, opacity: fadeIn ? 1 : 0 }}>
        {/* HEADER */}
        <header style={styles.header}>
          <div>
            <h2>Care Connect</h2>
            <small>
              Mode: <b>{loginType === "personal" ? "Pribadi" : "Keluarga"}</b>
            </small>
          </div>
          <button style={styles.logout} onClick={logout}>
            Keluar
          </button>
        </header>

        {/* STATUS */}
        <div style={styles.statusCard}>
          <h3>Status Kesehatan</h3>
          <p>Aktif & Terpantau</p>
        </div>

        {/* MENU */}
        <section style={styles.grid}>
          <Menu
            icon="🧑‍⚕️"
            label="Dokter"
            onClick={() => setModal({ title: "Dokter", mode: "doctor" })}
          />
          <Menu icon="💬" label="Chat" onClick={consultAuto} />
          <Menu icon="🤖" label="Chat Bot" onClick={() => navigate("/chat-bot")} />
          <Menu icon="📹" label="Video" onClick={() => setOpenVideo(true)} />
          <Menu icon="💳" label="Bayar" onClick={() => setOpenPayment(true)} />
          <Menu
            icon="🔔"
            label="Notif"
            onClick={() =>
              setNotif({
                title: "Care Connect",
                message: "Notifikasi aktif 🔔",
              })
            }
          />
          <Menu
            icon="💊"
            label={`Apotek ${cartCount ? `(${cartCount})` : ""}`}
            onClick={() => setApotekModal(true)}
          />
          <Menu
            icon="📄"
            label="Rekam"
            onClick={() =>
              setModal({
                title: "Rekam Medis",
                desc: "Data rekam medis pasien",
              })
            }
          />
        </section>

        {/* DOKTER ONLINE */}
        <section style={styles.cards}>
          <h3>Dokter Online</h3>

          {doctors
            .filter((d) => d.online)
            .map((doc) => (
              <Doctor
                key={doc.id}
                doctor={doc}
                onClick={() => {
                  sessionStorage.setItem("doctorName", doc.name);
                  sessionStorage.setItem("doctorSpec", doc.spec);
                  sessionStorage.setItem("chatMode", "doctor");
                  navigate("/chat");
                }}
              />
            ))}
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <Nav icon="🏠" label="Home" />
          <Nav icon="📊" label="Riwayat" />
          <Nav icon="📩" label="Inbox" />
          <Nav icon="👤" label="Akun" />
        </footer>
      </div>

      {/* MODAL */}
      {modal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>{modal.title}</h3>

            {modal.mode === "doctor" ? (
              doctorView === "list" ? (
                <DoctorList
                  onSelect={(doc) => {
                    setSelectedDoctor(doc);
                    setDoctorView("detail");
                  }}
                />
              ) : (
                <DoctorDetail
                  doctor={selectedDoctor}
                  onBack={() => setDoctorView("list")}
                  onConsult={() => {
                    sessionStorage.setItem(
                      "doctorName",
                      selectedDoctor.name
                    );
                    sessionStorage.setItem(
                      "doctorSpec",
                      selectedDoctor.spec
                    );
                    sessionStorage.setItem("chatMode", "doctor");
                    navigate("/chat");
                  }}
                />
              )
            ) : (
              <p>{modal.desc}</p>
            )}

            <button style={styles.modalBtn} onClick={() => setModal(null)}>
              Tutup
            </button>
          </div>
        </div>
      )}

      {openVideo && <VideoCall onClose={() => setOpenVideo(false)} />}
      {openPayment && (
        <PaymentQRIS amount={75000} onClose={() => setOpenPayment(false)} />
      )}
      {apotekModal && (
        <Apotek
          onClose={() => setApotekModal(false)}
          onCartUpdate={setCartCount}
        />
      )}
      {notif && <Notification {...notif} onClose={() => setNotif(null)} />}
    </div>
  );
}

/* ================= KOMPONEN ================= */

function Menu({ icon, label, onClick }) {
  return (
    <div style={styles.menu} onClick={onClick}>
      <span style={{ fontSize: 22 }}>{icon}</span>
      <small>{label}</small>
    </div>
  );
}

function Doctor({ doctor, onClick }) {
  return (
    <div style={styles.doctor} onClick={onClick}>
      <div style={styles.avatar}>{doctor.name[0]}</div>

      <div>
        <strong>{doctor.name}</strong>
        <p style={{ margin: 0, fontSize: 12 }}>
          {doctor.spec} • {doctor.hospital}
        </p>
      </div>

      <span
        style={{
          ...styles.status,
          background: doctor.online
            ? doctor.busy
              ? "#fdecea"
              : "#e6f5ec"
            : "#eee",
          color: doctor.busy ? "#c0392b" : "#2f5f45",
        }}
      >
        {!doctor.online ? "Offline" : doctor.busy ? "Sibuk" : "Online"}
      </span>
    </div>
  );
}

function Nav({ icon, label }) {
  return (
    <button style={styles.navBtn}>
      <span>{icon}</span>
      {label}
    </button>
  );
}

/* ================= STYLES ================= */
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
    minHeight: "95vh",
    background: "#f5f7fa",
    borderRadius: 28,
    overflow: "hidden",
  },
  header: {
    background: "linear-gradient(135deg,#2f5f45,#6fa47c)",
    color: "#fff",
    padding: 20,
    display: "flex",
    justifyContent: "space-between",
  },
  logout: { border: "none", borderRadius: 12, padding: "6px 12px" },
  statusCard: {
    margin: 20,
    padding: 16,
    background: "#1f4d38",
    color: "#fff",
    borderRadius: 18,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: 14,
    padding: "0 20px",
  },
  menu: {
    background: "#fff",
    borderRadius: 18,
    padding: 12,
    textAlign: "center",
    cursor: "pointer",
  },
  cards: { padding: 20 },
  doctor: {
    display: "flex",
    gap: 12,
    padding: 14,
    background: "#fff",
    borderRadius: 18,
    marginBottom: 10,
    cursor: "pointer",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "#6fa47c",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  status: {
    marginLeft: "auto",
    padding: "4px 10px",
    borderRadius: 12,
    fontSize: 11,
  },
  footer: {
    display: "flex",
    justifyContent: "space-around",
    padding: 10,
    background: "#fff",
  },
  navBtn: {
    border: "none",
    background: "none",
    fontSize: 11,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: { background: "#fff", padding: 24, borderRadius: 18 },
  modalBtn: {
    marginTop: 12,
    padding: "8px 16px",
    borderRadius: 12,
    border: "none",
    background: "#2f5f45",
    color: "#fff",
  },
};
