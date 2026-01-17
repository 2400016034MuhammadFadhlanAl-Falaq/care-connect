import React, { useState } from "react";

export default function PaymentQRIS({ amount = 50000, onClose }) {
  const [paid, setPaid] = useState(false);

  return (
    <div style={styles.overlay}>
      <div style={styles.box}>
        <h3>Pembayaran QRIS</h3>

        {!paid ? (
          <>
            <p style={{ fontSize: 13 }}>
              Total Pembayaran
              <br />
              <strong>Rp {amount.toLocaleString("id-ID")}</strong>
            </p>

            <div style={styles.qrBox}>
              <img
                src="/qris.png"
                alt="QRIS"
                style={{ width: 180 }}
              />
            </div>

            <p style={styles.note}>
              Scan QR menggunakan aplikasi e-wallet / m-banking
            </p>

            <button
              style={styles.payBtn}
              onClick={() => setPaid(true)}
            >
              Saya Sudah Bayar
            </button>
          </>
        ) : (
          <>
            <h4 style={{ color: "#2f7d4c" }}>✅ Pembayaran Berhasil</h4>
            <p style={{ fontSize: 12 }}>
              Terima kasih, pembayaran Anda telah diterima.
            </p>

            <button
              style={styles.doneBtn}
              onClick={onClose}
            >
              Selesai
            </button>
          </>
        )}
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
  box: {
    width: 300,
    background: "#fff",
    borderRadius: 20,
    padding: 20,
    textAlign: "center",
  },
  qrBox: {
    margin: "16px 0",
    padding: 12,
    borderRadius: 16,
    background: "#f5f7fa",
  },
  note: {
    fontSize: 11,
    color: "#555",
    marginBottom: 12,
  },
  payBtn: {
    width: "100%",
    padding: 10,
    borderRadius: 14,
    border: "none",
    background: "#2f5f45",
    color: "white",
    cursor: "pointer",
  },
  doneBtn: {
    marginTop: 12,
    width: "100%",
    padding: 10,
    borderRadius: 14,
    border: "none",
    background: "#2f7d4c",
    color: "white",
    cursor: "pointer",
  },
};
