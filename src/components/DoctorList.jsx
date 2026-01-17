import React, { useState } from "react";
import doctors from "../data/doctors";

export default function DoctorList({ onSelect }) {
  const [filter, setFilter] = useState("ALL");

  const hospitals = ["ALL", ...new Set(doctors.map(d => d.hospital))];

  const filtered =
    filter === "ALL"
      ? doctors
      : doctors.filter(d => d.hospital === filter);

  return (
    <div>
      <h3>Pilih Dokter</h3>

      <select
        value={filter}
        onChange={e => setFilter(e.target.value)}
        style={styles.select}
      >
        {hospitals.map(h => (
          <option key={h} value={h}>
            {h}
          </option>
        ))}
      </select>

      <div style={styles.list}>
        {filtered.map(doc => (
          <div
            key={doc.id}
            style={{
              ...styles.card,
              opacity: doc.online ? 1 : 0.5
            }}
            onClick={() => onSelect(doc)}
          >
            <div>
              <strong>{doc.name}</strong>
              <p>{doc.spec}</p>
              <small>{doc.hospital}</small>
            </div>
            <div>
              <span>⭐ {doc.rating}</span>
              <p style={{ color: doc.online ? "green" : "red" }}>
                {doc.online ? "Online" : "Offline"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  select: {
    width: "100%",
    padding: 8,
    marginBottom: 10,
    borderRadius: 10
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 10
  },
  card: {
    background: "white",
    padding: 14,
    borderRadius: 14,
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  }
};
