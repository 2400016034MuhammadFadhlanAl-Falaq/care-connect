export default function Header() {
return (
<header style={styles.header}>
<h2>Care Connect</h2>
<div style={styles.saldo}>
<h3>Status Kesehatan</h3>
<p>Aktif & Terpantau</p>
</div>
</header>
);
}


const styles = {
header: {
background: "linear-gradient(135deg,#2f5f45,#6fa47c)",
color: "white",
padding: 20,
borderBottomLeftRadius: 24,
borderBottomRightRadius: 24,
},
saldo: {
background: "#1f4d38",
borderRadius: 16,
padding: 15,
marginTop: 10,
},
};