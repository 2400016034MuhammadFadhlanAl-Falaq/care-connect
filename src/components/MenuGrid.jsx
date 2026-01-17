export default function MenuGrid() {
const menu = [
"Dokter",
"Chat",
"Video",
"Rekam Medis",
"Bayar",
"Jadwal",
"Notifikasi",
"Apotek",
];


return (
<div style={styles.grid}>
{menu.map((item, i) => (
<div key={i} style={styles.card} onClick={() => alert(item)}>
<span style={{ fontSize: 22 }}>📌</span>
<p>{item}</p>
</div>
))}
</div>
);
}


const styles = {
grid: {
display: "grid",
gridTemplateColumns: "repeat(4,1fr)",
gap: 15,
marginTop: -25,
},
card: {
background: "white",
padding: 12,
borderRadius: 16,
textAlign: "center",
cursor: "pointer",
},
};