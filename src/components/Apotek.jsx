import React, { useState, useEffect } from "react";

// Simulasi data apotek
const simulatedPharmacies = [
  {
    id: 1,
    name: "Apotek Sehat Sentosa",
    lat: -6.200,
    lng: 106.816,
    open: "08:00",
    close: "21:00",
    rating: 4.5,
    medicines: [
      { id: 1, name: "Paracetamol 500mg", price: 2500 },
      { id: 2, name: "Vitamin C 1000mg", price: 15000 },
    ],
  },
  {
    id: 2,
    name: "Apotek Keluarga",
    lat: -6.210,
    lng: 106.820,
    open: "09:00",
    close: "20:00",
    rating: 4.2,
    medicines: [
      { id: 3, name: "Antibiotik XYZ", price: 50000 },
      { id: 4, name: "Salep Kulit ABC", price: 20000 },
    ],
  },
  {
    id: 3,
    name: "Apotek Mitra Medika",
    lat: -6.195,
    lng: 106.810,
    open: "07:00",
    close: "22:00",
    rating: 4.8,
    medicines: [
      { id: 5, name: "Obat Flu", price: 12000 },
      { id: 6, name: "Vitamin D", price: 18000 },
    ],
  },
];

// Fungsi hitung jarak (Haversine)
function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function Apotek({ onClose }) {
  const [userPos, setUserPos] = useState(null);
  const [nearest, setNearest] = useState([]);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);
  const [cart, setCart] = useState([]);

  // Ambil lokasi user
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => alert("Gagal dapat lokasi, pakai default")
      );
    }
  }, []);

  // Hitung jarak & urutkan
  useEffect(() => {
    if (userPos) {
      const sorted = simulatedPharmacies
        .map((ph) => ({
          ...ph,
          distance: getDistance(userPos.lat, userPos.lng, ph.lat, ph.lng).toFixed(2),
        }))
        .sort((a, b) => a.distance - b.distance);
      setNearest(sorted);
    }
  }, [userPos]);

  function addToCart(med) {
    setCart((prev) => [...prev, med]);
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function checkout() {
    if (cart.length === 0) return alert("Keranjang kosong!");
    alert(`Checkout berhasil! Total: Rp ${cart.reduce((a,b)=>a+b.price,0)}`);
    setCart([]);
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>{selectedPharmacy ? selectedPharmacy.name : "Apotek Terdekat"}</h3>

        {!selectedPharmacy && (
          <>
            {nearest.length === 0 ? (
              <p>Menentukan lokasi...</p>
            ) : (
              <ul style={styles.list}>
                {nearest.map((ph) => (
                  <li key={ph.id} style={styles.item}>
                    <strong>{ph.name}</strong> <br />
                    Jarak: {ph.distance} km • Rating: {ph.rating} ⭐ <br />
                    Jam buka: {ph.open} - {ph.close} <br />
                    <button
                      style={styles.selectBtn}
                      onClick={() => setSelectedPharmacy(ph)}
                    >
                      Lihat Obat
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {selectedPharmacy && (
          <>
            <ul style={styles.list}>
              {selectedPharmacy.medicines.map((med) => (
                <li key={med.id} style={styles.item}>
                  {med.name} - Rp {med.price.toLocaleString()}{" "}
                  <button style={styles.addBtn} onClick={() => addToCart(med)}>
                    Tambah
                  </button>
                  <button style={styles.removeBtn} onClick={() => removeFromCart(med.id)}>
                    Hapus
                  </button>
                </li>
              ))}
            </ul>
            <p>Total: Rp {cart.reduce((a,b)=>a+b.price,0).toLocaleString()}</p>
            <button style={styles.checkoutBtn} onClick={checkout}>
              Checkout
            </button>
            <button style={styles.backBtn} onClick={() => setSelectedPharmacy(null)}>
              Kembali ke daftar apotek
            </button>
          </>
        )}

        <button style={styles.close} onClick={onClose}>
          Tutup
        </button>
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
    borderRadius: 16,
    padding: 20,
    width: 320,
    textAlign: "center",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  list: { listStyle: "none", padding: 0, margin: "10px 0" },
  item: {
    padding: 10,
    borderBottom: "1px solid #ddd",
    textAlign: "left",
  },
  selectBtn: {
    marginTop: 6,
    padding: "4px 8px",
    borderRadius: 8,
    border: "none",
    background: "#2f5f45",
    color: "white",
    cursor: "pointer",
  },
  addBtn: {
    marginLeft: 6,
    padding: "2px 6px",
    borderRadius: 6,
    border: "none",
    background: "#27ae60",
    color: "white",
    cursor: "pointer",
  },
  removeBtn: {
    marginLeft: 4,
    padding: "2px 6px",
    borderRadius: 6,
    border: "none",
    background: "#c0392b",
    color: "white",
    cursor: "pointer",
  },
  checkoutBtn: {
    marginTop: 8,
    padding: "6px 12px",
    borderRadius: 12,
    border: "none",
    background: "#2980b9",
    color: "white",
    cursor: "pointer",
  },
  backBtn: {
    marginTop: 6,
    padding: "6px 12px",
    borderRadius: 12,
    border: "none",
    background: "#7f8c8d",
    color: "white",
    cursor: "pointer",
  },
  close: {
    marginTop: 12,
    padding: "6px 12px",
    borderRadius: 12,
    border: "none",
    background: "#c0392b",
    color: "white",
    cursor: "pointer",
  },
};
