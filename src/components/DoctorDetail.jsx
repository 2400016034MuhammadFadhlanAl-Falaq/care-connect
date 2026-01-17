import React from "react";

export default function DoctorDetail({ doctor, onBack, onConsult }) {
  return (
    <div>
      <button onClick={onBack} style={styles.back}>
        ← Kembali
      </button>

      <h2>{doctor.name}</h2>
      <p><strong>Spesialis:</strong> {doctor.spec}</p>
      <p><strong>Rumah Sakit:</strong> {doctor.hospital}</p>
      <p><strong>Rating:</strong> ⭐ {doctor.rating}</p>

      <div style={styles.bio}>{doctor.bio}</div>

      <button
        onClick={onConsult}
        disabled={!doctor.online}
        style={{
          ...styles.btn,
          background: doctor.online ? "#2f5f45" : "#999"
        }}
      >
        {doctor.online ? "Mulai Konsultasi" : "Dokter Offline"}
      </button>
    </div>
  );
}

const styles = {
  back: {
    marginBottom: 10,
    border: "none",
    background: "none",
    cursor: "pointer"
  },
  bio: {
    background: "#f1f3f5",
    padding: 12,
    borderRadius: 12,
    margin: "10px 0"
  },
  btn: {
    width: "100%",
    padding: 12,
    borderRadius: 14,
    border: "none",
    color: "white",
    cursor: "pointer"
  }
};
